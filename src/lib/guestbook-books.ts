/**
 * The bespoke invitations that carry a guestbook, and the couple each one belongs to.
 *
 * A fixed list, so the public endpoint can only ever write to a book that exists.
 */
export const GUESTBOOKS: Record<string, string> = {
  'krsta-mina': 'كرستا و مينا',
};

export const GUESTBOOK_MAX_NAME = 60;
export const GUESTBOOK_MAX_MESSAGE = 400;

/** What a guest's browser is given. The date is an ISO string because it crosses JSON. */
export type GuestbookEntry = { id: string; name: string; message: string; createdAt: string };
