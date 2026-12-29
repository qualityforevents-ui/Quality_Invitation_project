'use client';

import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ConfettiBurst } from '@/components/invitation/ConfettiBurst';
import { getInvitationCopy } from '@/i18n/invitation';
import { invitationFontVariables } from '@/lib/fonts';
import { getTrack, trackUrl } from '@/lib/music';
import { useInvitationAudio } from '@/lib/useInvitationAudio';
import type { Lang } from '@/lib/types';
import type { ConfettiRecipe } from '@/themes/registry';
import { BurgundyCard } from './BurgundyCard';
import { EnvelopeCover } from './EnvelopeCover';
import { FallingPetals } from './FallingPetals';
import { LanguageButton, LanguageContext } from './language';
import { MusicButton } from './MusicButton';
import { ART, WEDDING } from './content';
import styles from './burgundy.module.css';

/** Seal, flap, then the letter rising. The card takes over as the letter clears the top. */
const OPENING_MS = 1500;

const THEME = {
  '--inv-bg': '#fdf5ea',
  '--inv-panel': '#fbe6df',
  '--inv-ink': '#4a1720',
  '--inv-muted': '#7d5548',
  '--inv-accent': '#a51c36',
  '--inv-accent-soft': '#c9984f',
  '--inv-line': 'rgba(185, 130, 60, 0.55)',
} as CSSProperties;

const FONTS: Record<Lang, CSSProperties> = {
  AR: {
    '--inv-display': 'var(--font-aref), Georgia, serif',
    '--inv-body': 'var(--font-amiri), Georgia, serif',
  } as CSSProperties,
  EN: {
    '--inv-display': 'var(--font-playfair), Georgia, serif',
    '--inv-body': 'var(--font-eb-garamond), Georgia, serif',
  } as CSSProperties,
};

const CONFETTI: ConfettiRecipe = {
  colors: ['#cf3a52', '#f4a3ab', '#e0b364', '#fbd3d0', '#a51c36'],
  shapes: ['petal', 'petal', 'circle'],
  count: 90,
};

export function BurgundyInvitation() {
  const [stage, setStage] = useState<'closed' | 'opening' | 'open'>('closed');
  const [lang, setLang] = useState<Lang>('AR');
  const timer = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const audio = useInvitationAudio(trackUrl(getTrack(WEDDING.musicTrackId)));
  const { labels } = getInvitationCopy(lang);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  function open() {
    if (stage !== 'closed') return;
    // First and synchronous: Safari only unlocks audio from inside the tap itself.
    audio.start();
    setStage('opening');
    timer.current = window.setTimeout(
      () => {
        window.scrollTo(0, 0);
        setStage('open');
      },
      reduced ? 0 : OPENING_MS,
    );
  }

  return (
    <div
      lang={lang.toLowerCase()}
      dir={lang === 'AR' ? 'rtl' : 'ltr'}
      style={{ ...THEME, ...FONTS[lang] }}
      className={`${invitationFontVariables} relative isolate min-h-dvh overflow-x-clip bg-inv-bg text-inv-ink`}
    >
      <div
        className={`fixed inset-0 -z-10 ${styles.ground}`}
        style={{ backgroundImage: `url(${ART.damask})` }}
        aria-hidden="true"
      >
        <div className={`absolute inset-0 ${styles.vignette}`} />
      </div>

      <LanguageContext value={lang}>
      <MotionConfig reducedMotion="user">
        <LanguageButton onSwitch={() => setLang((l) => (l === 'AR' ? 'EN' : 'AR'))} />

        <AnimatePresence mode="wait">
          {stage === 'open' ? (
            <BurgundyCard key="card" />
          ) : (
            <EnvelopeCover key="cover" opening={stage === 'opening'} onOpen={open} />
          )}
        </AnimatePresence>

        <FallingPetals />

        {stage === 'open' ? <ConfettiBurst recipe={CONFETTI} /> : null}

        {stage === 'open' && audio.available ? (
          <MusicButton
            muted={audio.muted}
            onToggle={audio.toggleMute}
            label={audio.muted ? labels.unmuteAudio : labels.muteAudio}
          />
        ) : null}
      </MotionConfig>
      </LanguageContext>
    </div>
  );
}
