import { NextResponse } from 'next/server';

const PRODUCTS_REVALIDATE_SECONDS = 60;

export async function GET() {
  try {
    const mockApiUrl = process.env.NEXT_PUBLIC_MOCK_API_URL;
    if (!mockApiUrl) {
      return NextResponse.json({ message: 'Missing NEXT_PUBLIC_MOCK_API_URL' }, { status: 500 });
    }

    // Avoid hanging requests so client can receive an explicit error state.
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const res = await fetch(`${mockApiUrl}/products`, {
      cache: 'force-cache',
      next: { revalidate: PRODUCTS_REVALIDATE_SECONDS },
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    
    if (!res.ok) {
      return NextResponse.json({ message: `Failed to fetch products: ${res.statusText}` }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json({ data });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      return NextResponse.json({ message: 'Request to MockAPI timed out' }, { status: 504 });
    }

    console.error('Error fetching products:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}