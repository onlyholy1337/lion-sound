import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource/onest/400.css';
import '@fontsource/onest/500.css';
import '@fontsource/onest/600.css';
import '@fontsource/onest/700.css';
import '@fontsource/sofia-sans-extra-condensed/700.css';
import '@fontsource/sofia-sans-extra-condensed/800.css';
import '@fontsource/sofia-sans-extra-condensed/900.css';
import '@fontsource/unbounded/700.css';
import '@fontsource/unbounded/800.css';

import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
