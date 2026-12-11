'use client';
import { useState } from 'react';

type State = { kind: 'idle' | 'sending' | 'ok' | 'err'; msg?: string };

export default function ContactForm() {
  const [s, set] = useState<State>({ kind: 'idle' });
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    set({ kind: 'sending' });
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const d = (await r.json().catch(() => ({}))) as { error?: string };
      if (r.ok) { set({ kind: 'ok', msg: 'Message sent. Thank you for reaching out.' }); form.reset(); }
      else set({ kind: 'err', msg: d.error ?? 'The message could not be sent.' });
    } catch { set({ kind: 'err', msg: 'Network error. Please try again or use LinkedIn.' }); }
  }
  return (
    <form onSubmit={onSubmit} noValidate>
      <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
      <label>Message<textarea name="message" rows={5} required minLength={10} maxLength={2000} /></label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn solid" disabled={s.kind === 'sending'}>{s.kind === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p className={`msg ${s.kind}`} role="status" aria-live="polite">{s.msg}</p>
    </form>
  );
}
