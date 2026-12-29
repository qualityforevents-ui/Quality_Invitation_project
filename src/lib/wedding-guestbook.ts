import { db, toDateOr } from './db';
import type { GuestbookEntry } from './wedding-guestbook-books';

/**
 * Messages guests leave on a bespoke invitation.
 *
 * Unlike a review, a message shows straight away: a guest who writes to a couple expects
 * to see it land, and the link only reaches people the couple sent it to. The operator
 * can hide one from /admin/wedding-guestbook, and hidden ones are kept rather than deleted.
 *
 * Each book is its own subcollection, so listing it newest first needs only the index
 * Firestore builds by itself. Hidden ones are dropped here instead of in the query,
 * because filtering there would need a composite index deployed by hand.
 */
export type GuestbookRecord = GuestbookEntry & { hidden: boolean };

const LIMIT = 300;

function messages(book: string) {
  return db().collection('guestbooks').doc(book).collection('messages');
}

/**
 * With no Firebase configured, `npm run dev` keeps messages in memory so the section can
 * be tried on any machine. Never in a production build, where a missing key must fail
 * loudly rather than swallow what guests wrote.
 */
const local = globalThis as unknown as { guestbookDev?: Record<string, GuestbookRecord[]> };
function devBook(book: string): GuestbookRecord[] | null {
  if (process.env.NODE_ENV !== 'development') return null;
  if (process.env.FIREBASE_PROJECT_ID || process.env.FIRESTORE_EMULATOR_HOST) return null;
  local.guestbookDev ??= {};
  return (local.guestbookDev[book] ??= []);
}

export async function listAllMessages(book: string): Promise<GuestbookRecord[]> {
  const dev = devBook(book);
  if (dev) return [...dev];

  const snapshot = await messages(book).orderBy('createdAt', 'desc').limit(LIMIT).get();
  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      name: String(data.name ?? ''),
      message: String(data.message ?? ''),
      hidden: data.hidden === true,
      createdAt: toDateOr(data.createdAt, new Date(0)).toISOString(),
    };
  });
}

export async function listVisibleMessages(book: string): Promise<GuestbookEntry[]> {
  const all = await listAllMessages(book);
  return all.filter((m) => !m.hidden).map(({ hidden: _, ...entry }) => entry);
}

export async function addMessage(
  book: string,
  input: { name: string; message: string },
): Promise<GuestbookEntry> {
  const createdAt = new Date();
  const dev = devBook(book);
  if (dev) {
    const entry = { id: crypto.randomUUID(), ...input, createdAt: createdAt.toISOString() };
    dev.unshift({ ...entry, hidden: false });
    return entry;
  }

  const ref = await messages(book).add({ ...input, hidden: false, createdAt });
  return { id: ref.id, ...input, createdAt: createdAt.toISOString() };
}

export async function setMessageHidden(book: string, id: string, hidden: boolean): Promise<void> {
  const dev = devBook(book);
  if (dev) {
    const entry = dev.find((m) => m.id === id);
    if (entry) entry.hidden = hidden;
    return;
  }
  await messages(book).doc(id).update({ hidden });
}
