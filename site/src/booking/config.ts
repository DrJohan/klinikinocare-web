import type { Locale } from '../clinicContact';

// Leave blank to hide the online booking buttons.
const publicBookingUrl = 'https://inocareklinik.docspe.com.my/guest-appointments/johan/Y5Gev4';

function appointmentUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
  } catch {
    // Keep the public booking controls hidden until a valid URL is configured.
  }
  return null;
}

export const bookingUrl = appointmentUrl(publicBookingUrl);
export const bookingPageHref = (locale: Locale) => locale === 'ms' ? '/booking/?lang=ms' : '/booking/';
