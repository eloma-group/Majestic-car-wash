import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { captureTracking } from './lib/tracking';
import './styles/site.css';
import './styles/pages.css';

captureTracking();

const el = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
// Prerendered pages already contain the HTML: hydrate it. The spa.html fallback is empty: render.
if (el.hasChildNodes()) hydrateRoot(el, app);
else createRoot(el).render(app);
