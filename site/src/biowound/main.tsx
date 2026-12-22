import React from 'react';
import ReactDOM from 'react-dom/client';
import BioWoundApp from './BioWoundApp';
import { bioWoundPaths } from '../clinic';
import '../index.css';

const locale = document.documentElement.lang === 'ms-MY' ? 'ms' : 'en';
const url = new URL(location.href);
const legacyLocale = url.searchParams.get('lang');

const hasLegacyLocale = legacyLocale === 'en' || legacyLocale === 'ms';
if (hasLegacyLocale) url.searchParams.delete('lang');

if (hasLegacyLocale && legacyLocale !== locale) {
  url.pathname = bioWoundPaths[legacyLocale];
  location.replace(url);
} else {
  if (hasLegacyLocale) history.replaceState(history.state, '', url);
  const root = document.getElementById('root')!;
  const app = (
    <React.StrictMode>
      <BioWoundApp locale={locale} />
    </React.StrictMode>
  );
  if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
  else ReactDOM.createRoot(root).render(app);
}
