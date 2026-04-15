import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const mockApiUrl = process.env.NEXT_PUBLIC_MOCK_API_URL;
    if (!mockApiUrl) {
      return NextResponse.json({ message: 'Missing NEXT_PUBLIC_MOCK_API_URL' }, { status: 500 });
    }

    const res = await fetch(`${mockApiUrl}/products`, { 
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (!res.ok) {
      return NextResponse.json({ message: `Failed to fetch products: ${res.statusText}` }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json({ data });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}