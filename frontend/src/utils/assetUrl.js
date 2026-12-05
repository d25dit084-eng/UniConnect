// Resolve backend-hosted asset paths (uploads) to absolute URLs.
// Never falls back to localhost in production builds.
const deriveOrigin = () => {
  if (import.meta.env.VITE_SOCKET_URL) return import.meta.env.VITE_SOCKET_URL.replace(/\/$/, '');
  const api = import.meta.env.VITE_API_URL;
  if (api && /^https?:\/\//.test(api)) return api.replace(/\/api\/?$/, '').replace(/\/$/, '');
  return import.meta.env.DEV ? 'http://localhost:5000' : '';
};

export const assetUrl = (p) => {
  if (!p) return '';
  if (/^(https?:|data:|blob:)/.test(p)) return p;
  return `${deriveOrigin()}${p}`;
};
