import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // In a real app, validate and create order here.
    const orderId = `ORD-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
    return NextResponse.json({ success: true, orderId }, { status: 200 });
  } catch (e) {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }
}
