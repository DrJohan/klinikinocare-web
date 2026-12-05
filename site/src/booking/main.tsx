import { createRoot } from 'react-dom/client';
import logo from '../../assets/logo-default-transparent.png';
import { waHref } from '../clinicContact';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { bookingPageHref, bookingUrl } from './config';
import '../index.css';

const content = {
  en: {
    home: 'Back to clinic website', language: 'Bahasa Melayu', title: 'Book an appointment',
    description: 'Book your visit to Klinik Inocare in Kuala Lumpur through Docspe.',
    unavailable: 'Online booking is currently unavailable.',
    openBooking: 'Continue to Docspe',
    details: 'The booking form asks for your name, mobile number, email address and purpose of visit.',
    help: 'Need help arranging or changing a visit?', whatsapp: 'WhatsApp the clinic', call: 'Call the clinic',
  },
  ms: {
    home: 'Kembali ke laman klinik', language: 'English', title: 'Tempah janji temu',
    description: 'Tempah lawatan anda ke Klinik Inocare di Kuala Lumpur melalui Docspe.',
    unavailable: 'Tempahan dalam talian tidak tersedia buat masa ini.',
    openBooking: 'Teruskan ke Docspe',
    details: 'Borang tempahan meminta nama, nombor telefon bimbit, alamat e-mel dan tujuan lawatan anda.',
    help: 'Perlu bantuan untuk mengatur atau menukar janji temu?', whatsapp: 'WhatsApp klinik', call: 'Telefon klinik',
  },
} as const;

const locale = new URLSearchParams(location.search).get('lang') === 'ms' ? 'ms' : 'en';
const otherLocale = locale === 'ms' ? 'en' : 'ms';
const copy = content[locale];
document.documentElement.lang = locale;
document.title = `${copy.title} | Klinik Inocare`;

function BookingPage() {
  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <header className="border-b border-[#DCEAF7] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <a href={`/${locale}/`} aria-label={copy.home}>
            <img src={logo} width="2560" height="654" alt="Klinik Inocare" className="h-auto w-40 sm:w-48" />
          </a>
          <a href={bookingPageHref(otherLocale)} hrefLang={otherLocale} lang={otherLocale} className="inline-flex min-h-11 items-center rounded-full border border-[#DCEAF7] px-4 text-sm font-bold text-[#234173] hover:bg-[#F7F9FC]">
            {copy.language}
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
        <h1 className="text-4xl font-bold tracking-tight text-[#234173] sm:text-5xl">{copy.title}</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[#475569] sm:text-lg">{copy.description}</p>

        <div className="mt-8 rounded-2xl border border-[#DCEAF7] bg-white p-5 sm:p-7">
          {bookingUrl ? (
            <>
              <p className="max-w-2xl text-sm leading-6 text-[#475569]">{copy.details}</p>
              <a href={bookingUrl} className="mt-4 inline-flex min-h-12 items-center rounded-full bg-[#234173] px-5 text-sm font-bold text-white hover:bg-[#172F57]">
                {copy.openBooking}
              </a>
            </>
          ) : (
            <p className="text-base font-semibold text-[#234173]">{copy.unavailable}</p>
          )}
        </div>

        <section aria-labelledby="booking-help" className="mt-8 border-t border-[#DCEAF7] pt-6">
          <h2 id="booking-help" className="text-lg font-bold text-[#234173]">{copy.help}</h2>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            <a href={waHref(locale)} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#234173] underline underline-offset-4">
              <WhatsAppIcon />{copy.whatsapp}
            </a>
            <a href="tel:+60397714550" className="inline-flex min-h-11 items-center text-sm font-bold text-[#234173] underline underline-offset-4">{copy.call}</a>
          </div>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<BookingPage />);
