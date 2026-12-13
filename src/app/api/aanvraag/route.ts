import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

/**
 * Receives the intake (/start-uw-project and the homepage) and the contact form, and emails them
 * to INQUIRY_TO through Resend. Without RESEND_API_KEY and INQUIRY_FROM nothing can be sent, and the
 * form says so and shows the phone number and email address. It never pretends a message was sent.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Vercel refuses request bodies over 4.5 MB, so the files stay below that together.
const MAX_FILES = 8;
const MAX_TOTAL = 4 * 1024 * 1024;

const LABELS: Record<string, string> = {
  'i-vak': 'Hulp bij',
  postcode: 'Postcode',
  start: 'Start of sleutel',
  plannen: 'Plannen',
  voornaam: 'Voornaam',
  naam: 'Naam',
  email: 'E-mail',
  telefoon: 'Telefoon',
  vraag: 'Vraag',
};

const FALLBACK = `Bel Pouya op 06 44052905 of mail ${site.email}, dan pakken we het direct op.`;

function fail(status: number, message: string) {
  return NextResponse.json({ ok: false, message }, { status });
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, `Versturen lukte niet. ${FALLBACK}`);
  }

  const kind = form.get('soort') === 'contact' ? 'contact' : 'intake';
  const text = (k: string) => {
    const v = form.get(k);
    return typeof v === 'string' ? v.trim() : '';
  };
  const email = text('email');
  const name = kind === 'contact' ? text('naam') : text('voornaam');
  if (!name || !EMAIL_RE.test(email) || (kind === 'contact' && !text('vraag'))) {
    return fail(400, 'Vul uw naam en een geldig e-mailadres in.');
  }

  const files = form.getAll('bestanden').filter((f): f is File => typeof f !== 'string' && f.size > 0);
  const total = files.reduce((n, f) => n + f.size, 0);
  if (files.length > MAX_FILES || total > MAX_TOTAL) {
    return fail(
      413,
      `De bestanden zijn samen te groot (maximaal ${MAX_FILES} bestanden en 4 MB). Verstuur zonder bestanden en mail ze daarna naar ${site.email}.`,
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM;
  const to = process.env.INQUIRY_TO ?? site.email;
  if (!apiKey || !from) {
    return fail(503, `Ons formulier is nog niet aangesloten. ${FALLBACK}`);
  }

  const lines: string[] = [];
  for (const [k, v] of form.entries()) {
    if (typeof v !== 'string' || k === 'soort' || !v.trim()) continue;
    lines.push(`${LABELS[k] ?? k}: ${v.trim()}`);
  }
  if (files.length) lines.push('', `Bijlagen: ${files.map((f) => f.name).join(', ')}`);

  const attachments = await Promise.all(
    files.map(async (f) => ({ filename: f.name, content: Buffer.from(await f.arrayBuffer()).toString('base64') })),
  );

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: kind === 'contact' ? `Vraag via de website: ${name}` : `Nieuwe projectaanvraag: ${name}`,
        text: lines.join('\n'),
        ...(attachments.length ? { attachments } : {}),
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
  } catch {
    return fail(502, `Versturen lukte niet. ${FALLBACK}`);
  }
  return NextResponse.json({ ok: true });
}
