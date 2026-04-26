const FALLBACK_PRODUCT_IMAGE = 'https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=1200&q=80';

export function normalizeImageUrl(image: unknown): string {
  if (typeof image !== 'string' || !image.trim()) {
    return FALLBACK_PRODUCT_IMAGE;
  }

  if (image.startsWith('/')) {
    return FALLBACK_PRODUCT_IMAGE;
  }

  try {
    const parsed = new URL(image);
    const isLocalhost = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';

    if (!isLocalhost) {
      return parsed.toString();
    }

    // Convert localhost absolute URLs to app-relative paths for server rendering compatibility.
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return image;
  }
}
