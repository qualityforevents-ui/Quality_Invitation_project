import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { addMessage, listVisibleMessages } from '@/lib/wedding-guestbook';
import { GUESTBOOK_MAX_MESSAGE, GUESTBOOK_MAX_NAME, GUESTBOOKS } from '@/lib/wedding-guestbook-books';
import { checkRateLimit, pruneRateLimits } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Context = { params: Promise<{ book: string }> };

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function GET(_: Request, { params }: Context) {
  const { book } = await params;
  if (!Object.hasOwn(GUESTBOOKS, book)) return fail('unknown', 404);

  try {
    return NextResponse.json({ ok: true, messages: await listVisibleMessages(book) });
  } catch (error) {
    console.error('[api/guestbook] could not load', error);
    return fail('load', 500);
  }
}

export async function POST(request: Request, { params }: Context) {
  const { book } = await params;
  if (!Object.hasOwn(GUESTBOOKS, book)) return fail('unknown', 404);

  pruneRateLimits();
  const headerList = await headers();
  const key =
    headerList.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    headerList.get('x-real-ip') ||
    'unknown';

  // Looser than reviews: a family on one wifi, or a whole mobile network behind one
  // address, are all real guests.
  if (!checkRateLimit(`guestbook:${key}`, 20, 10 * 60 * 1000).allowed) return fail('too many', 429);

  let body: { name?: unknown; message?: unknown } | null;
  try {
    body = await request.json();
  } catch {
    return fail('malformed', 400);
  }

  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (name.length < 2 || name.length > GUESTBOOK_MAX_NAME) return fail('name', 400);
  if (message.length < 2 || message.length > GUESTBOOK_MAX_MESSAGE) return fail('message', 400);

  try {
    return NextResponse.json({ ok: true, entry: await addMessage(book, { name, message }) });
  } catch (error) {
    console.error('[api/guestbook] could not save', error);
    return fail('save', 500);
  }
}
