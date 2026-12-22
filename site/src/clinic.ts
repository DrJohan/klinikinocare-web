const streetAddress = 'G06 & G07, VUE Residence Service Suite 102, Jalan Pahang';
const postalCode = '53300';
const city = 'Kuala Lumpur';
const address = `${streetAddress}, ${postalCode} ${city}`;
const primaryPhoneLabel = '+60 3-9771 4550';
const mobilePhoneLabel = '+60 17-897 4751';

export const clinic = {
  name: 'Klinik Inocare',
  streetAddress,
  postalCode,
  city,
  address,
  primaryPhoneLabel,
  mobilePhoneLabel,
  primaryPhone: primaryPhoneLabel.replace(/[ -]/g, ''),
  mobilePhone: mobilePhoneLabel.replace(/[ -]/g, ''),
  whatsappNumber: mobilePhoneLabel.replace(/\D/g, ''),
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  regularHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
    { days: ['Saturday'], opens: '10:00', closes: '15:00' },
  ],
} as const;

export const bioWoundPaths = { en: '/biowound/', ms: '/ms/biowound/' } as const;
