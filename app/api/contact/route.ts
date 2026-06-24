import { NextResponse } from 'next/server';

// POST /api/contact — landing-page contact form. Emails the team inbox via
// Resend.
// (Out3: no rate limit. A loop can flood the team inbox.)
export async function POST(request: Request): Promise<NextResponse> {
  const body = await request.json();
  const { name, email, message } = body;

  if (!email || !message) {
    return NextResponse.json({ error: 'missing_fields' }, { status: 400 });
  }

  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: 'ShipDeck <hello@shipdeck.example>',
      to: 'team@shipdeck.example',
      subject: `Contact form — ${name ?? 'anonymous'}`,
      text: `From: ${email}\n\n${message}`,
    }),
  });

  return NextResponse.json({ ok: true });
}
