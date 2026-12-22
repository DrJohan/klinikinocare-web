import { renderToString } from 'react-dom/server';
import App from './App';
import BioWoundApp from './biowound/BioWoundApp';
import { bioWoundContent, type BioWoundLocale } from './biowound/content';
import { bioWoundPaths, clinic } from './clinic';

const origin = 'https://klinikinocare.my';

const clinicSchema = {
  '@type': 'MedicalClinic',
  '@id': `${origin}/#clinic`,
  name: clinic.name,
  url: `${origin}/en/`,
  logo: `${origin}/assets/logo-default.png`,
  telephone: clinic.primaryPhone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: clinic.streetAddress,
    postalCode: clinic.postalCode,
    addressLocality: clinic.city,
    addressCountry: 'MY',
  },
  areaServed: { '@type': 'Country', name: 'Malaysia' },
  openingHoursSpecification: clinic.regularHours.map(({ days, opens, closes }) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: days,
    opens,
    closes,
  })),
};

export function renderPage(language: BioWoundLocale, isBioWound: boolean) {
  const page = isBioWound ? <BioWoundApp locale={language} /> : <App language={language} />;
  const graph = isBioWound ? [
    {
      '@type': 'MedicalWebPage',
      name: `${bioWoundContent[language].hero.title} | BioWound, ${clinic.name}`,
      url: origin + bioWoundPaths[language],
      inLanguage: `${language}-MY`,
      about: { '@type': 'MedicalCondition', name: language === 'ms' ? 'Luka' : 'Wounds' },
      publisher: { '@id': clinicSchema['@id'] },
    },
    clinicSchema,
  ] : [clinicSchema];

  return {
    markup: renderToString(page),
    structuredData: { '@context': 'https://schema.org', '@graph': graph },
  };
}
