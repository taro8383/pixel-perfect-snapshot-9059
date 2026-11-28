// Production URL used for canonicals and sitemap. Override with VITE_SITE_URL when the domain changes.
export const SITE_URL = (import.meta.env['VITE_SITE_URL'] || 'https://taro8383.github.io/pixel-perfect-snapshot-9059').replace(/\/$/, '');

// Vite base path: '/' locally and on Lovable, '/pixel-perfect-snapshot-9059/' on GitHub Pages.
export const BASE_PATH = (import.meta.env['BASE_URL'] || '/').replace(/\/$/, '');

// Prefix static assets so they resolve from a GitHub Pages project subdirectory.
export const publicUrl = (path: string) =>
  `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;

// Build an absolute path back to the landing page, optionally with a query string.
export const homeUrl = (query = '') => `${BASE_PATH}/${query}`;

// Absolute OpenGraph image URL. SITE_URL already includes the GitHub Pages subpath.
export const ogImageUrl = (path: string) =>
  `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

// TODO: replace with your real name
export const FOUNDER_NAME = '[Insert your real name]';

// TODO: replace with your real photo path/URL
export const FOUNDER_PHOTO_URL = '';

// TODO: verify this is your real WhatsApp number
export const WHATSAPP_NUMBER = '38268741151';

export const CHECKLIST_NAME = 'Free 2026 Pre-Arrival Sequence Checklist';

// TODO: paste your Google Doc checklist URL
export const CHECKLIST_URL = 'https://docs.google.com/document/d/REPLACE_WITH_YOUR_CHECKLIST_DOC_ID/edit';

// TODO: add your Stripe/Gumroad checkout URL when ready
export const VAULT_CHECKOUT_URL = '';
