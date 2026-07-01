import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();

  const res = await fetch(`${process.env.API_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) {
    return NextResponse.json(
      { error: json?.errors?.error || json?.error || 'Registration failed' },
      { status: res.status }
    );
  }

  return NextResponse.json(json);
}
