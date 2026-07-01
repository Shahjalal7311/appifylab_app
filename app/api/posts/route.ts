import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const token = req.headers.get('Authorization');

  const res = await fetch(`${process.env.API_URL}/posts`, {
    headers: {
      Accept: 'application/json',
      ...(token ? { Authorization: token } : {}),
    },
  });

  const json = await res.json();

  if (!res.ok) {
    return NextResponse.json(
      { error: json?.error || 'Failed to fetch posts' },
      { status: res.status }
    );
  }

  return NextResponse.json(json);
}
