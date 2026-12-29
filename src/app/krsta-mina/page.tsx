import type { Metadata, Viewport } from 'next';
import { BurgundyInvitation } from '@/custom/burgundy/BurgundyInvitation';
import { WEDDING } from '@/custom/burgundy/content';
import { formatEventDate } from '@/lib/format';

const title = 'كرستا ومينا | دعوة فرح';
const description = formatEventDate(WEDDING.date, 'AR');

/**
 * A bespoke invitation, outside the customer flow. A folder route wins over [slug], so
 * this address is reserved in lib/slug.ts to keep a customer from being given it.
 */
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, type: 'website', locale: 'ar_EG' },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = { themeColor: '#fdf5ea' };

export default function KrstaMinaPage() {
  return <BurgundyInvitation />;
}
