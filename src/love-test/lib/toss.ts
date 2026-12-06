import { Analytics, Share, Review } from '@apps-in-toss/web-framework';

function safe<T>(fn: () => T | Promise<T>): void {
  try {
    const r = fn();
    if (r && typeof (r as Promise<unknown>).catch === 'function') {
      (r as Promise<unknown>).catch(() => {});
    }
  } catch {
    /* not in Toss app */
  }
}

export function logEvent(logName: string, params: Record<string, string | number | boolean> = {}): void {
  safe(() => Analytics.log({ log_name: logName, log_type: 'event', params } as never));
}

export function logScreen(name: string): void {
  safe(() => Analytics.log({ log_name: name, log_type: 'screen' } as never));
}

export async function shareResultMessage(message: string): Promise<boolean> {
  try {
    await Share.sendMessage({ message });
    return true;
  } catch {
    return false;
  }
}

export async function shareResultLink(path: string, ogImageUrl?: string): Promise<string | null> {
  try {
    return await Share.createLink({ path, ogImageUrl });
  } catch {
    return null;
  }
}

export function requestAppReview(): void {
  safe(() => {
    if (Review.request.isSupported()) return Review.request();
    return undefined;
  });
}
