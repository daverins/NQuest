import { getCurrentFirebaseIdToken } from '../lib/firebase';
import type { PaidLandId, PassType, PaymentReceipt } from '../types/quest';

export interface PaystackConfigResponse {
  configured: boolean;
  mode: 'test' | 'live' | 'unconfigured';
  currency: 'NGN';
  passes: {
    single_land: {
      passType: 'single_land';
      name: string;
      amountNaira: number;
      billing: 'one_time';
    };
    full_quest: {
      passType: 'full_quest';
      name: string;
      amountNaira: number;
      billing: 'one_time';
    };
  };
}

export interface PaystackInitializeResponse {
  accessCode: string;
  authorizationUrl?: string;
  reference: string;
  passType: PassType;
  targetLandId?: PaidLandId;
  amountNaira: number;
  creditAppliedNaira: number;
  mode: 'test' | 'live' | 'unconfigured';
}

interface PaystackResumeCallbacks {
  onSuccess?: (transaction: { reference?: string; trxref?: string }) => void;
  onCancel?: () => void;
  onError?: (error: { message?: string }) => void;
}

interface PaystackPopInstance {
  resumeTransaction: (accessCode: string, callbacks?: PaystackResumeCallbacks) => void;
}

type PaystackPopConstructor = new () => PaystackPopInstance;

declare global {
  interface Window {
    PaystackPop?: PaystackPopConstructor;
  }
}

const PAYSTACK_INLINE_SRC = 'https://js.paystack.co/v2/inline.js';
let scriptLoadPromise: Promise<PaystackPopConstructor> | null = null;

export function loadPaystackInline(): Promise<PaystackPopConstructor> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Paystack checkout requires a browser environment.'));
  }

  if (window.PaystackPop) {
    return Promise.resolve(window.PaystackPop);
  }

  if (scriptLoadPromise) {
    return scriptLoadPromise;
  }

  scriptLoadPromise = new Promise<PaystackPopConstructor>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${PAYSTACK_INLINE_SRC}"]`
    );

    const handleLoaded = () => {
      if (window.PaystackPop) {
        resolve(window.PaystackPop);
      } else {
        scriptLoadPromise = null;
        reject(new Error('Paystack checkout script loaded, but PaystackPop was unavailable.'));
      }
    };

    const handleError = () => {
      scriptLoadPromise = null;
      reject(new Error('Could not load Paystack Checkout. Please check your internet connection.'));
    };

    if (existing) {
      existing.addEventListener('load', handleLoaded, { once: true });
      existing.addEventListener('error', handleError, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = PAYSTACK_INLINE_SRC;
    script.async = true;
    script.onload = handleLoaded;
    script.onerror = handleError;
    document.head.appendChild(script);
  });

  return scriptLoadPromise;
}

export async function fetchPaystackConfig(): Promise<PaystackConfigResponse> {
  const res = await fetch('/api/paystack/config', {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error('Could not load Paystack configuration.');
  }
  return (await res.json()) as PaystackConfigResponse;
}

export async function initializePaystackTransaction(params: {
  passType: PassType;
  targetLandId?: PaidLandId;
  email: string;
  learnerName?: string;
  priorReferences?: string[];
}): Promise<PaystackInitializeResponse> {
  const res = await fetch('/api/paystack/initialize', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(params),
  });

  const data = (await res.json()) as PaystackInitializeResponse & {
    error?: string;
    code?: string;
  };

  if (!res.ok) {
    const err = new Error(data.error || 'Could not start Paystack payment.') as Error & {
      code?: string;
    };
    err.code = data.code;
    throw err;
  }

  return data;
}

export async function verifyPaystackTransaction(
  reference: string
): Promise<PaymentReceipt> {
  const idToken = await getCurrentFirebaseIdToken();
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (idToken) {
    headers.Authorization = `Bearer ${idToken}`;
  }

  const res = await fetch(`/api/paystack/verify/${encodeURIComponent(reference)}`, {
    method: 'GET',
    headers,
  });

  const data = (await res.json()) as {
    verified?: boolean;
    payment?: PaymentReceipt;
    error?: string;
  };

  if (!res.ok || !data.verified || !data.payment) {
    throw new Error(data.error || 'Payment verification failed.');
  }

  return data.payment;
}

export async function restorePaystackPurchases(query: string): Promise<{
  receipts: PaymentReceipt[];
  learnerName?: string;
}> {
  const idToken = await getCurrentFirebaseIdToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (idToken) {
    headers.Authorization = `Bearer ${idToken}`;
  }

  const res = await fetch('/api/paystack/restore', {
    method: 'POST',
    headers,
    body: JSON.stringify({ query }),
  });

  const data = (await res.json()) as {
    restored?: boolean;
    receipts?: PaymentReceipt[];
    learnerName?: string;
    error?: string;
  };

  if (!res.ok || !data.restored || !Array.isArray(data.receipts) || data.receipts.length === 0) {
    throw new Error(
      data.error || 'No verified Paystack passes were found for that email or receipt reference.'
    );
  }

  return {
    receipts: data.receipts,
    learnerName: data.learnerName,
  };
}

