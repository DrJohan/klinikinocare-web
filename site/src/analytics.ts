import type { Locale } from './clinicContact';

export type AnalyticsConsent = 'granted' | 'denied' | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const CONSENT_KEY = 'inocare-analytics-consent';
const containerId = import.meta.env.VITE_GTM_CONTAINER_ID?.trim();

function savedConsent(): AnalyticsConsent {
  try {
    const choice = localStorage.getItem(CONSENT_KEY);
    return choice === 'granted' || choice === 'denied' ? choice : null;
  } catch {
    return null;
  }
}

// Google commands use an arguments object, while named GTM events use plain objects.
function command(..._args: unknown[]) {
  window.dataLayer?.push(arguments);
}

function loadContainer() {
  if (!containerId || !/^GTM-[A-Z0-9]+$/.test(containerId) || document.querySelector('script[data-gtm-id]')) return;

  window.dataLayer ??= [];
  command('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  command('consent', 'update', { analytics_storage: 'granted' });
  command('set', {
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.async = true;
  script.dataset.gtmId = containerId;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + containerId;
  document.head.appendChild(script);

  // Stop the running tag if the visitor revokes consent in another tab.
  window.addEventListener('storage', (event) => {
    if ((event.key === CONSENT_KEY || event.key === null) && savedConsent() !== 'granted') stopAnalytics();
  });
}

function stopAnalytics() {
  if (!document.querySelector('script[data-gtm-id]')) return;
  command('consent', 'update', { analytics_storage: 'denied' });
  location.reload();
}

export function initialiseAnalytics() {
  const consent = savedConsent();
  if (consent === 'granted') loadContainer();
  return consent;
}

export function setAnalyticsConsent(value: Exclude<AnalyticsConsent, null>) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Fail closed if the preference cannot be saved.
    stopAnalytics();
    return;
  }
  if (value === 'granted') loadContainer();
  else stopAnalytics();
}

type ClinicEvent = 'whatsapp_click' | 'call_click' | 'directions_click' | 'booking_click'
  | 'biowound_click' | 'language_switch' | 'scroll_depth' | 'service_interest';
type Placement = 'navigation' | 'mobile_navigation' | 'hero' | 'pathway' | 'visit' | 'contact_card' | 'floating' | 'home_care';

export function track(event: ClinicEvent, details: { language: Locale; placement?: Placement; percent?: number }) {
  if (savedConsent() !== 'granted') return;
  // Clear absent keys so GTM never reuses a previous click's values.
  window.dataLayer?.push({
    event,
    site_language: details.language,
    placement: details.placement,
    percent: details.percent,
  });
}
