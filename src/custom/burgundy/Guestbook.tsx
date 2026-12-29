'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState, type FormEvent } from 'react';
import {
  GUESTBOOK_MAX_MESSAGE,
  GUESTBOOK_MAX_NAME,
  type GuestbookEntry,
} from '@/lib/wedding-guestbook-books';
import { EASE_OUT } from '@/lib/motion';
import { useText } from './language';

const PAGE = 6;

/* 16px at least: iOS zooms the whole page into any field smaller than that. */
const FIELD =
  'w-full rounded-2xl border border-inv-line bg-white/80 px-4 py-3 font-inv-body text-lg text-inv-ink placeholder:text-inv-muted/80 focus:border-inv-accent focus:outline-none';

export function Guestbook({ book }: { book: string }) {
  const t = useText().t.guestbook;
  const endpoint = `/api/wedding-guestbook/${book}`;
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [shown, setShown] = useState(PAGE);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'incomplete'>('idle');

  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { messages: GuestbookEntry[] } | null) => {
        if (!data) return;
        // Anything the guest managed to send while this was loading stays on top.
        setEntries((mine) => {
          const loaded = new Set(data.messages.map((m) => m.id));
          return [...mine.filter((m) => !loaded.has(m.id)), ...data.messages];
        });
      })
      // The form still works without the wall, so a failed load is not worth an error.
      .catch(() => {});
    return () => controller.abort();
  }, [endpoint]);

  async function send(event: FormEvent) {
    event.preventDefault();
    if (state === 'sending') return;
    if (name.trim().length < 2 || message.trim().length < 2) {
      setState('incomplete');
      return;
    }

    setState('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const { entry } = (await response.json()) as { entry: GuestbookEntry };
      setEntries((current) => [entry, ...current]);
      setMessage('');
      setState('sent');
    } catch {
      setState('failed');
    }
  }

  return (
    <div>
      <form onSubmit={send} noValidate className="mt-5 space-y-3 text-start">
        <input
          className={FIELD}
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={GUESTBOOK_MAX_NAME}
          placeholder={t.name}
          aria-label={t.name}
          autoComplete="name"
        />
        <textarea
          className={`${FIELD} block min-h-28 resize-none leading-relaxed`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={GUESTBOOK_MAX_MESSAGE}
          placeholder={t.message}
          aria-label={t.message}
        />
        <button
          type="submit"
          disabled={state === 'sending'}
          className="tap-target w-full rounded-full bg-inv-accent px-8 py-3 font-inv-body text-lg text-[#fff8ee] transition active:scale-[0.98] disabled:opacity-60"
        >
          {state === 'sending' ? t.sending : t.send}
        </button>
        <p role="status" className="min-h-7 text-center font-inv-body text-base text-inv-accent">
          {state === 'sent' || state === 'failed' || state === 'incomplete' ? t[state] : null}
        </p>
      </form>

      <ul className="mt-3 space-y-3 text-start">
        <AnimatePresence initial={false}>
          {entries.slice(0, shown).map((entry) => (
            <motion.li
              key={entry.id}
              layout="position"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="rounded-2xl border border-inv-line bg-inv-panel/80 px-5 py-4 font-inv-body"
            >
              <p dir="auto" className="text-lg leading-relaxed break-words whitespace-pre-line text-inv-ink">
                {entry.message}
              </p>
              <p dir="auto" className="mt-1 text-base break-words text-inv-accent">
                {entry.name}
              </p>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {entries.length > shown ? (
        <button
          type="button"
          onClick={() => setShown((n) => n + PAGE * 2)}
          className="tap-target mt-4 font-inv-body text-lg text-inv-accent underline underline-offset-4"
        >
          {t.more}
        </button>
      ) : null}
    </div>
  );
}
