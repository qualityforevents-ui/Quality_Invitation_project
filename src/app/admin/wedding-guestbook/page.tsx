import { revalidatePath } from 'next/cache';
import { SubmitButton } from '@/components/admin/ActionButton';
import { AdminHeader, EmptyState, SectionHeading } from '@/components/admin/AdminChrome';
import { assertOperator, requireOperator } from '@/lib/admin-auth';
import { cn } from '@/lib/cn';
import { formatShortDateTime } from '@/lib/format';
import { listAllMessages, setMessageHidden } from '@/lib/wedding-guestbook';
import { GUESTBOOKS } from '@/lib/wedding-guestbook-books';

export const dynamic = 'force-dynamic';

async function setHidden(formData: FormData): Promise<void> {
  'use server';
  await assertOperator();

  const book = String(formData.get('book') ?? '');
  const id = String(formData.get('id') ?? '');
  if (!Object.hasOwn(GUESTBOOKS, book) || !id) return;

  await setMessageHidden(book, id, formData.get('hidden') === 'true');
  revalidatePath('/admin/wedding-guestbook');
}

/** Guest messages show on the invitation straight away. This is where one is taken down. */
export default async function AdminGuestbookPage() {
  await requireOperator();

  const books = await Promise.all(
    Object.entries(GUESTBOOKS).map(async ([id, couple]) => ({
      id,
      couple,
      messages: await listAllMessages(id),
    })),
  );

  return (
    <>
      <AdminHeader title="رسايل الضيوف" back="/admin/reviews" />

      <main className="mx-auto flex w-full max-w-lg flex-col gap-3 px-4 py-4 pb-28">
        {books.map((book) => (
          <section key={book.id} className="flex flex-col gap-3">
            <SectionHeading>{book.couple}</SectionHeading>
            {book.messages.length === 0 ? <EmptyState>لسه محدش كتب رسالة.</EmptyState> : null}

            {book.messages.map((entry) => (
              <article
                key={entry.id}
                className={cn(
                  'flex flex-col gap-3 rounded-2xl border border-adm-line bg-adm-panel px-4 py-3.5',
                  entry.hidden && 'opacity-60',
                )}
              >
                <div>
                  <p className="text-sm font-bold">{entry.name}</p>
                  <p className="mt-0.5 text-xs text-adm-muted">
                    {formatShortDateTime(new Date(entry.createdAt), 'AR')}
                    {entry.hidden ? ' · مخفية' : ''}
                  </p>
                </div>
                <p className="text-sm leading-relaxed break-words text-adm-text">{entry.message}</p>
                <form action={setHidden}>
                  <input type="hidden" name="book" value={book.id} />
                  <input type="hidden" name="id" value={entry.id} />
                  <input type="hidden" name="hidden" value={String(!entry.hidden)} />
                  <SubmitButton variant="secondary" size="sm" className="w-full" pendingLabel="...">
                    {entry.hidden ? 'اظهرها تاني' : 'اخفي'}
                  </SubmitButton>
                </form>
              </article>
            ))}
          </section>
        ))}
      </main>
    </>
  );
}
