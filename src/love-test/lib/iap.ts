import { IAP } from '@apps-in-toss/web-framework';

export const PRODUCT_SKU = 'ait.0000112917.b37906a8.fe71f3aec1.6473257185';
const PAID_KEY = 'love_type_paid';
const ORDERS_KEY = 'love_type_paid_orders';
const PAID_EVENT = 'love-paid-changed';

export function isIapSupported(): boolean {
  try {
    return IAP.createOneTimePurchaseOrder.isSupported();
  } catch {
    return false;
  }
}

export function hasPaid(): boolean {
  try {
    return !!localStorage.getItem(PAID_KEY);
  } catch {
    return false;
  }
}

export function grantPaid(orderId?: string): void {
  try {
    localStorage.setItem(PAID_KEY, orderId || 'owned');
    if (orderId) {
      const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      if (!orders.includes(orderId)) {
        orders.push(orderId);
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      }
    }
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(PAID_EVENT));
}

export function subscribePaid(cb: () => void): () => void {
  window.addEventListener(PAID_EVENT, cb);
  return () => window.removeEventListener(PAID_EVENT, cb);
}

export type PurchaseResult = 'success' | 'cancelled' | 'failed' | 'unsupported';

export async function purchaseProduct(): Promise<PurchaseResult> {
  if (!isIapSupported()) return 'unsupported';
  return new Promise((resolve) => {
    let cleanup: (() => void) | undefined;
    try {
      cleanup = IAP.createOneTimePurchaseOrder({
        options: {
          sku: PRODUCT_SKU,
          processProductGrant: async ({ orderId }) => {
            grantPaid(orderId);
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
          if (code === 'ITEM_ALREADY_OWNED') {
            grantPaid();
            resolve('success');
          } else {
            resolve(code === 'USER_CANCELED' ? 'cancelled' : 'failed');
          }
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
    return res.products.find((p) => p.sku === PRODUCT_SKU) || res.products[0] || null;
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
        grantPaid(order.orderId);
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
