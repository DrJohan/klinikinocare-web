import { clinic } from './clinic';

export type Locale = 'en' | 'ms';

export function waHref(language: Locale, topic?: string) {
  const text = language === 'ms'
    ? `Salam Klinik Inocare. Saya ingin bertanya${topic ? ` tentang ${topic}` : ''} dan mengatur penilaian klinikal.`
    : `Hello Klinik Inocare. I would like to ask${topic ? ` about ${topic}` : ''} and arrange a clinical assessment.`;
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
