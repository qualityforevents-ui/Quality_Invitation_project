'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { formatEventDate } from '@/lib/format';
import { EASE_OUT } from '@/lib/motion';
import { ART, WEDDING } from './content';
import { useText } from './language';
import styles from './burgundy.module.css';

export function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 20.6 10.7 19.4C5.6 14.8 2.4 11.9 2.4 8.3 2.4 5.4 4.7 3.2 7.5 3.2c1.7 0 3.4.8 4.5 2.1a6 6 0 0 1 4.5-2.1c2.8 0 5.1 2.2 5.1 5.1 0 3.6-3.2 6.5-8.3 11.1L12 20.6Z" />
    </svg>
  );
}

/** A sealed envelope. The whole of it is the button, so nobody has to hit the seal. */
export function EnvelopeCover({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  const { lang, t } = useText();

  return (
    <motion.div
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
    >
      {[
        'top-0 left-0',
        'right-0 bottom-0 rotate-180',
      ].map((place) => (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          key={place}
          src={ART.corner}
          alt=""
          className={cn('pointer-events-none absolute w-[min(62vw,19rem)]', place)}
        />
      ))}

      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: opening ? 0 : 1, y: 0 }}
        transition={{ duration: opening ? 0.4 : 1, ease: EASE_OUT }}
      >
        <h1 className="font-inv-display text-[2.6rem] leading-[1.35]">
          <span className={cn('block', styles.lettering)}>{t.names[0]}</span>
          <span className="-my-2 block text-2xl text-inv-accent" aria-hidden="true">
            {t.and}
          </span>
          <span className={cn('block', styles.lettering)}>{t.names[1]}</span>
        </h1>
        <p className="mt-1 font-inv-body text-base text-inv-muted">
          {formatEventDate(WEDDING.date, lang)}
        </p>
      </motion.div>

      <motion.button
        type="button"
        onClick={onOpen}
        disabled={opening}
        aria-label={t.open}
        className="relative mt-12 cursor-pointer rounded-lg"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: EASE_OUT }}
      >
        <span className={cn('block', !opening && styles.breathe)}>
          <span className={cn('block', styles.envelope, opening && styles.open)}>
            <span className={styles.back} />
            {opening ? <span className={styles.flap}><span className={styles.flapFace} /></span> : null}
            <span className={cn('grid place-items-center text-[#b01f39]', styles.letter)}>
              <Heart className="h-9 w-9" />
            </span>
            <span className={styles.fold}><span className={styles.side} /></span>
            <span className={styles.fold}><span className={styles.bottom} /></span>
            {opening ? null : <span className={styles.flap}><span className={styles.flapFace} /></span>}
            <span className={styles.seal}>
              <Heart className="h-[38%] w-[38%] drop-shadow-[0_1px_0_rgba(40,0,6,0.8)]" />
            </span>
          </span>
        </span>
      </motion.button>

      <motion.p
        className="relative mt-10 font-inv-body text-lg text-inv-accent"
        initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.6, delay: opening ? 0 : 0.7 }}
      >
        {t.tapToOpen}
      </motion.p>
    </motion.div>
  );
}
