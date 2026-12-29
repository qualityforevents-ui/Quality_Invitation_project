import type { Metadata, Viewport } from 'next';
import { BurgundyInvitation } from '@/custom/burgundy/BurgundyInvitation';

/* What WhatsApp shows under the link. */
const title = 'Krsta & Mina';
const description =
  'We invite you to the wedding celebration of Krsta & Mina | Tuesday, January 12, 2027 | Church of St. George and Anba Abraam';

/**
 * A bespoke invitation, outside the customer flow. A folder route wins over [slug], so
 * this address is reserved in lib/slug.ts to keep a customer from being given it.
 */
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = { themeColor: '#fdf5ea' };

export default function KrstaMinaPage() {
  return <BurgundyInvitation />;
}
