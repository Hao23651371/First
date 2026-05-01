const FALLBACK_PRODUCT_IMAGE = 'https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=1200&q=80';

function isHttpUrl(value: string) {
  return /^https?:\/\//i.test(value);
}

export function normalizeImageUrl(image: unknown): string {
  if (typeof image !== 'string' || !image.trim()) {
    return FALLBACK_PRODUCT_IMAGE;
  }

  const trimmed = image.trim();

  if (isHttpUrl(trimmed)) {
    return trimmed;
  }

  if (trimmed.startsWith('//')) {
    return `https:${trimmed}`;
  }

  if (trimmed.startsWith('/')) {
    return trimmed;
  }

  try {
    return new URL(trimmed).toString();
  } catch {
    return FALLBACK_PRODUCT_IMAGE;
  }
}
