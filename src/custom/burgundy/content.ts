import { getEventInstant } from '@/lib/format';

/**
 * Everything specific to this couple, in one place.
 *
 * This invitation is bespoke rather than built through the customer flow, so its details
 * live here instead of in a database row. Its words, in both languages, are in
 * language.tsx.
 */
export const WEDDING = {
  /** 12/1 read the Egyptian way, day first: 12 January 2027, a Tuesday. */
  date: new Date(Date.UTC(2027, 0, 12)),
  /** "HH:MM" in Cairo. The time line stays off the card until this is set. */
  time: '18:00' as string | null,

  venueMapUrl: 'https://maps.app.goo.gl/KERiryyyMKMUfoUZ9' as string | null,

  /** The same place as the link above, by its Google id. Needs no API key. */
  venueMapEmbed: 'https://maps.google.com/maps?cid=15248073346044063433&z=16&output=embed' as string | null,

  musicTrackId: 'ehsasy-maak',

  /** Key into GUESTBOOKS in src/lib/wedding-guestbook-books.ts. */
  guestbook: 'krsta-mina',
};

const ASSETS = '/custom/burgundy';

export const ART = {
  frame: `${ASSETS}/frame.webp`,
  bouquetA: `${ASSETS}/bouquet-a.webp`,
  bouquetB: `${ASSETS}/bouquet-b.webp`,
  corner: `${ASSETS}/corner.webp`,
  divider: `${ASSETS}/divider.webp`,
  damask: `${ASSETS}/damask.webp`,
};

export const HERO_PHOTO = `${ASSETS}/hero.webp`;

export const GALLERY = ['childhood', 'evening', 'lights'].map((name) => `${ASSETS}/${name}.webp`);

/** With no time yet the countdown runs to the start of the day itself, in Cairo. */
export const EVENT_INSTANT_MS = getEventInstant(WEDDING.date, WEDDING.time ?? '00:00').getTime();
