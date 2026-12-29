'use client';

import { createContext, useContext } from 'react';
import type { Lang } from '@/lib/types';

/** Every word on the invitation, in both languages. Dates and labels come from the app. */
export const TEXT = {
  AR: {
    names: ['كرستا', 'مينا'],
    and: 'و',
    label: 'دعوة فرح',
    open: 'افتح الدعوة',
    tapToOpen: 'اضغط لفتح الدعوة',
    couple: 'العروسين',
    verse: '«إذًا لَيسا بَعدُ اثنَينِ بل جَسَدٌ واحِدٌ. فالّذي جَمَعَهُ اللهُ لا يُفَرِّقُهُ إنسانٌ»',
    verseSource: '(مت 19: 6)',
    message: [
      'بكل الحب والفرحة، حابين نشارككم أجمل يوم في حياتنا سنين كتير سوا ❤️',
      'وجودكم معانا هيكمّل فرحتنا، ومستنيينكم تنورونا وتشاركونا فرحتنا مش هتكمل غير بيكم ❤️',
    ],
    gallery: 'لحظات من حكايتنا',
    galleryAlts: ['العروسين وهما أطفال', 'العروسين في سهرة', 'العروسين قدام صورهم والأنوار'],
    photo: (index: number, total: number) => `صورة ${index} من ${total}`,
    date: 'موعدنا',
    /** Saturday first, the way an Egyptian wall calendar runs. */
    weekdays: ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'],
    venue: 'المكان',
    venueName: 'كنيسة الشهيد العظيم مارجرجس والأنبا ابرآم',
    venueAddress: '54 شارع عبد العزيز فهمي، النزهة، القاهرة',
    map: 'خريطة المكان',
    openMap: 'افتح اللوكيشن',
    guestbook: {
      heading: 'سيبولنا كلمة حلوة',
      name: 'اسمك',
      message: 'اكتب رسالتك للعروسين',
      send: 'ابعت الرسالة',
      sending: 'بنبعتها...',
      sent: 'رسالتك وصلت، شكرًا من قلبنا',
      failed: 'الرسالة ماوصلتش، جرب تاني كمان شوية',
      incomplete: 'اكتب اسمك ورسالتك الأول',
      more: 'شوف رسايل أكتر',
    },
    madeBy: 'صنع بواسطة qlty.events',
  },
  EN: {
    names: ['Krsta', 'Mina'],
    and: '&',
    label: 'Wedding Invitation',
    open: 'Open the invitation',
    tapToOpen: 'Tap to open',
    couple: 'The couple',
    verse: '“So they are no longer two, but one flesh. What God has joined together, let no one separate.”',
    verseSource: '(Matthew 19:6)',
    message: [
      'With all our love and joy, we would like to share with you the most beautiful day of our lives. Here’s to many years together ❤️',
      'Having you with us will complete our happiness. We can’t wait for you to light up our day and share our joy, because it wouldn’t be complete without you ❤️',
    ],
    gallery: 'Moments of Our Story',
    galleryAlts: [
      'The couple as children',
      'The couple on an evening out',
      'The couple in front of their photos and lights',
    ],
    photo: (index: number, total: number) => `Photo ${index} of ${total}`,
    date: 'Save the Date',
    weekdays: ['Sa', 'Su', 'Mo', 'Tu', 'We', 'Th', 'Fr'],
    venue: 'The Venue',
    venueName: 'Church of the Great Martyr St. George and Anba Abraam',
    venueAddress: '54 Abd El Aziz Fahmy St., El Nozha, Cairo',
    map: 'Map of the venue',
    openMap: 'Open Location',
    guestbook: {
      heading: 'Leave Us a Message',
      name: 'Your name',
      message: 'Write a message to the couple',
      send: 'Send Message',
      sending: 'Sending...',
      sent: 'Your message is here. Thank you from our hearts',
      failed: 'Your message did not go through. Please try again shortly',
      incomplete: 'Please write your name and a message first',
      more: 'See more messages',
    },
    madeBy: 'Made by qlty.events',
  },
} as const;

export const LanguageContext = createContext<Lang>('AR');

export function useText() {
  const lang = useContext(LanguageContext);
  return { lang, t: TEXT[lang] };
}

/** Shows the language it switches to, written in that language. */
export function LanguageButton({ onSwitch }: { onSwitch: () => void }) {
  const { lang } = useText();
  const english = lang === 'AR';

  return (
    <button
      type="button"
      onClick={onSwitch}
      lang={english ? 'en' : 'ar'}
      className="absolute top-[calc(1rem+env(safe-area-inset-top))] left-4 z-40 flex h-11 min-w-20 items-center justify-center rounded-full border-2 border-[#e0bd80] bg-[#fffaf2] px-4 text-base font-semibold text-inv-accent shadow-[0_6px_16px_rgba(110,60,35,0.28)] transition active:scale-95"
      style={{ fontFamily: english ? 'var(--font-playfair)' : 'var(--font-cairo)' }}
    >
      {english ? 'English' : 'عربي'}
    </button>
  );
}
