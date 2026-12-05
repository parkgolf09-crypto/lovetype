import { IAP } from '@apps-in-toss/web-framework';

export const PREMIUM_SKU = 'premium_report';
const PREMIUM_KEY = 'love_type_premium';
const PREMIUM_ORDERS_KEY = 'love_type_premium_orders';
const PREMIUM_EVENT = 'love-premium-changed';

export function isIapSupported(): boolean {
  try {
    return IAP.createOneTimePurchaseOrder.isSupported();
  } catch {
    return false;
  }
}

export function hasPremium(): boolean {
  try {
    return !!localStorage.getItem(PREMIUM_KEY);
  } catch {
    return false;
  }
}

export function grantPremium(orderId?: string): void {
  try {
    localStorage.setItem(PREMIUM_KEY, orderId || 'owned');
    if (orderId) {
      const orders = JSON.parse(localStorage.getItem(PREMIUM_ORDERS_KEY) || '[]');
      if (!orders.includes(orderId)) {
        orders.push(orderId);
        localStorage.setItem(PREMIUM_ORDERS_KEY, JSON.stringify(orders));
      }
    }
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(PREMIUM_EVENT));
}

export function subscribePremium(cb: () => void): () => void {
  window.addEventListener(PREMIUM_EVENT, cb);
  return () => window.removeEventListener(PREMIUM_EVENT, cb);
}

export type PurchaseResult = 'success' | 'cancelled' | 'failed' | 'unsupported';

export async function purchasePremium(): Promise<PurchaseResult> {
  if (!isIapSupported()) return 'unsupported';
  return new Promise((resolve) => {
    let cleanup: (() => void) | undefined;
    try {
      cleanup = IAP.createOneTimePurchaseOrder({
        options: {
          sku: PREMIUM_SKU,
          processProductGrant: async ({ orderId }) => {
            grantPremium(orderId);
            return true;
          },
        },
        onEvent: async (event) => {
          cleanup?.();
          if (event.type === 'success') resolve('success');
        },
        onError: (error) => {
          cleanup?.();
          const code = (error as { code?: string })?.code;
          resolve(code === 'USER_CANCELED' ? 'cancelled' : 'failed');
        },
      });
    } catch (error) {
      const code = (error as { code?: string })?.code;
      resolve(code === 'USER_CANCELED' ? 'cancelled' : code === 'UNSUPPORTED_APP_VERSION' ? 'unsupported' : 'failed');
    }
  });
}

export async function fetchProduct() {
  if (!isIapSupported()) return null;
  try {
    const res = await IAP.getProductItemList();
    return res.products.find((p) => p.sku === PREMIUM_SKU) || res.products[0] || null;
  } catch {
    return null;
  }
}

export async function recoverPendingOrders(): Promise<void> {
  if (!isIapSupported() || !IAP.getPendingOrders.isSupported()) return;
  try {
    const res = await IAP.getPendingOrders();
    for (const order of res.orders || []) {
      try {
        grantPremium(order.orderId);
        if (IAP.completeProductGrant.isSupported()) {
          await IAP.completeProductGrant({ params: { orderId: order.orderId } });
        }
      } catch {
        /* retry on next launch */
      }
    }
  } catch {
    /* ignore */
  }
}
