'use client';

import { motion, useInView, useReducedMotion, type PanInfo } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useText } from './language';
import { EASE_OUT } from '@/lib/motion';

const ADVANCE_MS = 3400;
const SWIPE_PX = 36;

export type CarouselPhoto = { src: string; alt: string };

/** Shortest way round from the current photo to this one: 0 in front, -1 and 1 beside. */
function offsetFrom(index: number, active: number, total: number): number {
  const raw = (index - active + total) % total;
  return raw > total / 2 ? raw - total : raw;
}

/**
 * Photos turning on their own, one in front and its neighbours angled behind it.
 *
 * It moves by itself only while somebody can see it, and any swipe or tap restarts the
 * wait, so a photo a guest has just chosen is never taken away from them early. With
 * reduced motion set it stays still and is moved by hand.
 */
export function PhotoCarousel({ photos }: { photos: CarouselPhoto[] }) {
  const { t } = useText();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const total = photos.length;

  useEffect(() => {
    if (!inView || held || reduced || total < 2) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % total), ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [active, inView, held, reduced, total]);

  function onPanEnd(_: PointerEvent, info: PanInfo) {
    setHeld(false);
    if (Math.abs(info.offset.x) < SWIPE_PX) return;
    const step = info.offset.x < 0 ? 1 : -1;
    setActive((i) => (i + step + total) % total);
  }

  return (
    <div ref={ref} dir="ltr">
      <motion.div
        className="relative mx-auto h-[23rem] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
        style={{ perspective: 1100 }}
        onPanStart={() => setHeld(true)}
        onPanEnd={onPanEnd}
      >
        {photos.map((photo, index) => {
          const offset = offsetFrom(index, active, total);
          const front = offset === 0;

          return (
            <motion.div
              key={photo.src}
              className="absolute inset-y-0 left-1/2 my-auto h-fit w-[16.25rem]"
              initial={false}
              animate={{
                x: `calc(-50% + ${offset * 6.4}rem)`,
                scale: front ? 1 : 0.76,
                rotateY: offset * -34,
                opacity: Math.abs(offset) > 1 ? 0 : 1,
              }}
              transition={{ duration: 0.95, ease: EASE_OUT }}
              style={{ zIndex: front ? 3 : 1 }}
              onClick={() => setActive(index)}
              aria-hidden={!front}
            >
              {/* The arch is not only decoration: the childhood photo arrived with an
                  arched border of its own, and this shape sits just inside it. The radius is half
                  the width exactly, since rounded-full would flatten the lower corners. */}
              <div className="rounded-t-[8.125rem] rounded-b-[1.4rem] bg-gradient-to-b from-[#f3dcae] via-[#c9984f] to-[#ecd09a] p-[3px] shadow-[0_24px_40px_-18px_rgba(110,60,35,0.6)]">
                <div className="relative aspect-3/4 overflow-hidden rounded-t-[7.9375rem] rounded-b-[1.25rem] bg-inv-panel">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    draggable={false}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-[#fdf5ea] transition-opacity duration-700"
                    style={{ opacity: front ? 0 : 0.5 }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-3 flex justify-center">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={t.photo(index + 1, total)}
            aria-current={index === active}
            className="tap-target flex items-center justify-center"
          >
            <span
              className={`h-2 rounded-full transition-all duration-300 ${
                index === active ? 'w-6 bg-inv-accent' : 'w-2 bg-inv-accent/40'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
