'use client';

import { useState } from 'react';
import Link from 'next/link';
import DiamondMark from '@/components/DiamondMark';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactPage() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      message: String(data.get('message') || ''),
      // honeypot — bots fill every field; humans won't see this
      website: String(data.get('website') || ''),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Something went wrong');
      }
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  return (
    <section className="max-w-3xl mx-auto px-6 md:px-10 pt-16 md:pt-24">
      <p className="flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-muted mb-4">
        <DiamondMark size={10} />
        Contact
      </p>
      <h1 className="font-display text-5xl md:text-6xl tracking-tight mb-6">
        Say hello.
      </h1>
      <p className="text-lg text-ink/80 leading-relaxed max-w-prose mb-6">
        Commissions, collaborations, or just hi — drop a line below and I&apos;ll
        get back to you. You can also email me at{' '}
        <a href="mailto:jamie@jamiediamonds.com" className="link-underline">
          jamie@jamiediamonds.com
        </a>{' '}
        or DM on{' '}
        <a
          href="https://instagram.com/jdiamonds_art"
          target="_blank"
          rel="noreferrer"
          className="link-underline"
        >
          Instagram
        </a>
        .
      </p>

      {status === 'sent' ? (
        <div className="border border-ink p-8">
          <p className="font-display text-2xl mb-2">Message sent.</p>
          <p className="text-ink/80">
            Thanks for reaching out — I&apos;ll reply as soon as I can.
          </p>
          <Link href="/work" className="link-underline text-sm mt-4 inline-block">
            Keep browsing →
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <Field label="Name" name="name" required />
          <Field label="Email" name="email" type="email" required />
          <Field label="Message" name="message" as="textarea" rows={6} required />

          {/* Honeypot — visually hidden from humans */}
          <div aria-hidden className="hidden">
            <label>
              Website
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
          </div>

          {status === 'error' && error && (
            <p className="text-sm text-red-700">Couldn&apos;t send — {error}</p>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="bg-ink text-paper px-8 py-3 text-sm tracking-wide hover:bg-ink/85 transition-colors disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      )}
    </section>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
  as = 'input',
  rows,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  as?: 'input' | 'textarea';
  rows?: number;
}) {
  const shared =
    'w-full bg-transparent border-b border-ink/30 focus:border-ink outline-none py-2 text-ink placeholder:text-muted';

  return (
    <label className="block">
      <span className="block text-xs tracking-[0.2em] uppercase text-muted mb-2">
        {label}
        {required && <span aria-hidden> *</span>}
      </span>
      {as === 'textarea' ? (
        <textarea
          name={name}
          rows={rows}
          required={required}
          className={shared + ' resize-y'}
        />
      ) : (
        <input type={type} name={name} required={required} className={shared} />
      )}
    </label>
  );
}
