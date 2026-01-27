// Google Analytics 4 event tracking

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

type GAEventParams = {
  [key: string]: string | number | boolean | undefined;
};

export const trackEvent = (eventName: string, params?: GAEventParams) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params);
  }
};

// QR Code events
export const trackQRGenerate = (qrType: string, hasIcon: boolean, style: string, color: string) => {
  trackEvent('qr_generate', {
    qr_type: qrType,
    has_icon: hasIcon,
    qr_style: style,
    qr_color: color,
  });
};

export const trackQRDownload = () => {
  trackEvent('qr_download');
};

export const trackQRShare = (success: boolean) => {
  trackEvent('qr_share', {
    success,
  });
};

export const trackQRCopy = (success: boolean) => {
  trackEvent('qr_copy', {
    success,
  });
};

// Email signup events
export const trackEmailSignup = (source: 'popup' | 'section' | 'contact') => {
  trackEvent('email_signup', {
    source,
  });
};

// Contact form events
export const trackContactSubmit = () => {
  trackEvent('contact_submit');
};

// Tip jar events
export const trackTipStarted = (amount: string, source: 'modal' | 'section') => {
  trackEvent('tip_started', {
    tip_amount: amount,
    source,
  });
};

export const trackTipCompleted = (amountDollars: number) => {
  trackEvent('tip_completed', {
    tip_amount_dollars: amountDollars,
    currency: 'usd',
  });
};

export const trackTipSkipped = () => {
  trackEvent('tip_skipped');
};
