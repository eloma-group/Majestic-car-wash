// Build-time renderer used by scripts/prerender.mjs (not shipped to the browser)
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { ROUTES, REDIRECTS, getMeta, headTags, titleTag, NOT_FOUND, SITE_URL, PAGES } from './seo';

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
