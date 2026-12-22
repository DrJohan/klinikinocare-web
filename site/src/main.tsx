import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root')!;
const language = document.documentElement.lang === 'ms-MY' ? 'ms' : 'en';
const app = (
  <React.StrictMode>
    <App language={language} />
  </React.StrictMode>
);

if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
