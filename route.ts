import { NextResponse } from 'next/server';
import { site } from '@/data/site';

const str = (v: unknown, min: number, max: number) => typeof v === 'string' && v.trim().length >= min && v.length <= max;

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  if (b.website) return NextResponse.json({ error: 'Rejected.' }, { status: 400 }); // honeypot
  if (!str(b.name, 1, 100)) return NextResponse.json({ error: 'Please enter your name.' }, { status: 422 });
  if (!str(b.email, 5, 200) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(b.email))) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 422 });
  if (!str(b.message, 10, 2000)) return NextResponse.json({ error: 'Please write a message of at least 10 characters.' }, { status: 422 });

  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !to || !from)
    return NextResponse.json({ error: `The contact form is not connected to an email service yet. Please reach out on LinkedIn: ${site.linkedin}` }, { status: 501 });

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, reply_to: String(b.email), subject: `Portfolio message from ${String(b.name).slice(0, 100)}`, text: `${b.message}\n\nFrom: ${b.name} <${b.email}>` }),
  });
  if (!r.ok) return NextResponse.json({ error: 'The message could not be sent. Please try again later or use LinkedIn.' }, { status: 502 });
  return NextResponse.json({ ok: true });
}
