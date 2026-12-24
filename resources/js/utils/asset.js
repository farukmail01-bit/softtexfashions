/**
 * Resolves static assets with the Laravel application base URL.
 * Strips stale localhost/127.0.0.1 origins and HTTP-on-HTTPS mismatches so
 * media library, gallery, and storefront images always load reliably.
 */
export function assetUrl(path) {
  if (!path) return '';
  let resolved = String(path).trim();
  if (!resolved) return '';

  if (resolved.startsWith('data:') || resolved.startsWith('blob:')) {
    return resolved;
  }

  if (resolved.startsWith('http://') || resolved.startsWith('https://')) {
    if (typeof window === 'undefined') return resolved;
    try {
      const parsed = new URL(resolved);
      const isLocalOrigin = ['localhost', '127.0.0.1', '0.0.0.0', '::1', '[::1]'].includes(parsed.hostname);
      const isSameHostHttpOnHttps =
        parsed.hostname === window.location.hostname &&
        parsed.protocol === 'http:' &&
        window.location.protocol === 'https:';
      const isLocalAppPath =
        parsed.pathname.startsWith('/images/') ||
        parsed.pathname.startsWith('/uploads/') ||
        parsed.pathname.startsWith('/storage/') ||
        parsed.pathname.startsWith('/pdf/');

      if (isLocalOrigin || isSameHostHttpOnHttps || (isLocalAppPath && parsed.hostname !== window.location.hostname && parsed.hostname.includes('softtex'))) {
        resolved = `${parsed.pathname}${parsed.search}${parsed.hash}`;
      } else {
        return resolved;
      }
    } catch {
      return resolved;
    }
  }

  let baseUrl = (typeof window !== 'undefined' ? window.__SOFTTEX_BASE_URL__ : '') || '';
  if (typeof window !== 'undefined') {
    if (baseUrl) {
      try {
        const parsedBase = new URL(baseUrl, window.location.origin);
        const baseIsLocal = ['localhost', '127.0.0.1', '0.0.0.0', '::1', '[::1]'].includes(parsedBase.hostname);
        const currentIsLocal = ['localhost', '127.0.0.1', '0.0.0.0', '::1', '[::1]'].includes(window.location.hostname);
        if (baseIsLocal && !currentIsLocal) {
          baseUrl = '';
        } else if (window.location.protocol === 'https:' && baseUrl.startsWith('http://')) {
          baseUrl = baseUrl.replace(/^http:\/\//i, 'https://');
        }
      } catch {
        baseUrl = '';
      }
    }

    if (!baseUrl) {
      const loc = window.location.pathname;
      const match = loc.match(/^(.*\/public)/);
      baseUrl = match ? match[1] : '';
    }
  }

  const cleanBase = baseUrl.replace(/\/$/, '');
  const rawPath = resolved.startsWith('/') ? resolved : `/${resolved}`;
  const cleanPath = rawPath.includes(' ') ? encodeURI(rawPath) : rawPath;
  return `${cleanBase}${cleanPath}`;
}

export function fullAssetUrl(path) {
  const resolved = assetUrl(path);
  if (!resolved) return '';
  if (typeof window === 'undefined') return resolved;
  try {
    return new URL(resolved, window.location.origin).href;
  } catch {
    return resolved;
  }
}
