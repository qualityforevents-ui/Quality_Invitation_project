'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Countdown } from '@/components/invitation/Countdown';
import { Reveal } from '@/components/invitation/Reveal';
import { getInvitationCopy } from '@/i18n/invitation';
import { cn } from '@/lib/cn';
import { SITE_URL } from '@/lib/constants';
import { formatEventDate, formatEventDateParts, formatEventTimeParts } from '@/lib/format';
import { EASE_OUT } from '@/lib/motion';
import {
  ART,
  EVENT_INSTANT_MS,
  GALLERY,
  HERO_PHOTO,
  WEDDING,
} from './content';
import { Guestbook } from './Guestbook';
import { useText } from './language';
import { MonthCalendar } from './MonthCalendar';
import { PhotoCarousel } from './PhotoCarousel';
import styles from './burgundy.module.css';

function Art({ src, className }: { src: string; className?: string }) {
  /* eslint-disable-next-line @next/next/no-img-element */
  return <img src={src} alt="" decoding="async" className={cn('pointer-events-none', className)} />;
}

function Garland() {
  return (
    <Reveal className="my-8">
      <Art src={ART.divider} className="mx-auto w-full max-w-[24rem]" />
    </Reveal>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-inv-display text-[1.9rem] leading-[1.5]">
      <span className={cn('inline-block', styles.lettering)}>{children}</span>
    </h2>
  );
}

/** The opening in the frame artwork, as fractions of the image. */
const OPENING = { left: '16.2%', top: '12.3%', width: '67.6%', height: '75.4%' };

function FramedPhoto() {
  const { t } = useText();

  return (
    <div className="relative mx-auto -mt-4 w-full max-w-[25rem]">
      <div className="absolute overflow-hidden" style={OPENING}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={HERO_PHOTO} alt={t.couple} className="h-full w-full object-cover" />
        <div className="absolute inset-0 shadow-[inset_0_4px_16px_rgba(70,35,15,0.35)]" />
      </div>
      <Art src={ART.frame} className="relative w-full" />

      <motion.div
        className="absolute -bottom-[7%] -left-[15%] w-[60%]"
        initial={{ opacity: 0, scale: 0.82, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.35, ease: EASE_OUT }}
      >
        <Art src={ART.bouquetA} className="w-full" />
      </motion.div>
      <motion.div
        className="absolute top-[14%] -right-[17%] w-[41%]"
        initial={{ opacity: 0, scale: 0.82, rotate: 8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.5, ease: EASE_OUT }}
      >
        <Art src={ART.bouquetB} className="w-full" />
      </motion.div>
    </div>
  );
}

export function BurgundyCard() {
  const { lang, t } = useText();
  const copy = getInvitationCopy(lang);
  const date = formatEventDateParts(WEDDING.date, lang);
  const time = WEDDING.time ? formatEventTimeParts(WEDDING.time, lang) : null;

  return (
    <main className="relative mx-auto w-full max-w-md overflow-hidden px-6 pt-12 pb-20 text-center">
      <Reveal immediate>
        <p className="font-inv-body text-lg text-inv-accent">{t.label}</p>
      </Reveal>

      <Reveal immediate delay={0.1} className="-mx-4">
        <FramedPhoto />
      </Reveal>

      <Reveal immediate delay={0.3} className="mt-10">
        <h1 className="font-inv-display text-[3.1rem] leading-[1.35]">
          <span className={cn('block', styles.lettering)}>{t.names[0]}</span>
          <span className="-my-3 block text-3xl text-inv-accent" aria-hidden="true">
            {t.and}
          </span>
          <span className={cn('block', styles.lettering)}>{t.names[1]}</span>
        </h1>
        <p className="mt-2 font-inv-body text-lg text-inv-muted">
          {formatEventDate(WEDDING.date, lang)}
        </p>
      </Reveal>

      <Garland />

      <Reveal>
        <blockquote className="font-inv-body text-[1.4rem] leading-[2.15] text-inv-ink text-balance">
          {t.verse}
        </blockquote>
        <p className="mt-3 font-inv-body text-base text-inv-accent">{t.verseSource}</p>
      </Reveal>

      <Garland />

      <Reveal className="space-y-5 font-inv-body text-[1.2rem] leading-[2] text-inv-ink">
        {t.message.map((paragraph) => (
          <p key={paragraph} className="text-pretty">
            {paragraph}
          </p>
        ))}
      </Reveal>

      <Reveal className="-mx-6 mt-16">
        <Heading>{t.gallery}</Heading>
        <div className="mt-4">
          <PhotoCarousel photos={GALLERY.map((src, i) => ({ src, alt: t.galleryAlts[i] }))} />
        </div>
      </Reveal>

      <Garland />

      <Reveal>
        <Heading>{t.date}</Heading>
        <div className="mt-4 flex items-center justify-center gap-5 font-inv-body text-inv-ink">
          <span className="w-20 border-y border-inv-line py-2 text-lg">{date.weekday}</span>
          <span className={cn('font-[family-name:var(--font-playfair)] text-7xl leading-none', styles.lettering)}>
            {date.day}
          </span>
          <span className="w-20 border-y border-inv-line py-2 text-lg">{date.month}</span>
        </div>
        {time ? (
          <p className="mt-4 font-inv-body text-xl text-inv-ink">
            {copy.labels.time} <span className="numeric">{time.clock}</span> {time.period}
          </p>
        ) : null}
      </Reveal>

      <Reveal className="mt-10">
        <MonthCalendar date={WEDDING.date} title={`${date.month} ${date.year}`} />
      </Reveal>

      <Reveal className="-mx-5 mt-12">
        <Countdown targetMs={EVENT_INSTANT_MS} copy={copy} eventType="WEDDING" />
      </Reveal>

      <Garland />

      <Reveal>
        <Heading>{t.venue}</Heading>
        <p className="mt-3 font-inv-body text-2xl leading-relaxed text-inv-ink text-balance">{t.venueName}</p>
        <p className="mt-1 font-inv-body text-lg text-inv-muted">{t.venueAddress}</p>
        {WEDDING.venueMapEmbed ? (
          <iframe
            src={`${WEDDING.venueMapEmbed}&hl=${lang.toLowerCase()}`}
            title={t.map}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="mt-5 block h-72 w-full rounded-3xl border-[3px] border-[#e0bd80] bg-inv-panel shadow-[0_16px_30px_-16px_rgba(110,60,35,0.55)]"
          />
        ) : null}
        {WEDDING.venueMapUrl ? (
          <a
            href={WEDDING.venueMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-target mt-6 inline-flex items-center rounded-full bg-inv-accent px-8 py-3 font-inv-body text-lg text-[#fff8ee] transition active:scale-95"
          >
            {t.openMap}
          </a>
        ) : null}
      </Reveal>

      <Garland />

      <Reveal>
        <Heading>{t.guestbook.heading}</Heading>
        <Guestbook book={WEDDING.guestbook} />
      </Reveal>

      <Garland />

      <a
        href={SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-inv-body text-sm text-inv-muted transition hover:text-inv-accent"
      >
        {t.madeBy}
      </a>
    </main>
  );
}
