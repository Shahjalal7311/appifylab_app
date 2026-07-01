import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const token = req.cookies.get('token')?.value;

  if (token) {
    await fetch(`${process.env.API_URL}/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }).catch(() => {});
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set('token', '', { path: '/', maxAge: 0 });
  return res;
}
