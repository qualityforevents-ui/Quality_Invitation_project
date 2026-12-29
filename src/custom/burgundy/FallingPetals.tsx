import type { CSSProperties } from 'react';
import styles from './burgundy.module.css';

const COLOURS = [
  'linear-gradient(135deg, #e4667a, #b01f39)',
  'linear-gradient(135deg, #fde3e0, #f0b4b4)',
  'linear-gradient(135deg, #f4a3ab, #cf3a52)',
];

/**
 * A few petals drifting the whole time the invitation is open.
 *
 * Spread by arithmetic on the index rather than Math.random, so the server and the
 * browser agree on every petal and hydration stays quiet. The negative delay starts each
 * one part way down, so the page never opens on an empty sky.
 */
export function FallingPetals({ count = 12 }: { count?: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const duration = 13 + ((i * 7) % 9);
        const size = 9 + ((i * 5) % 8);

        return (
          <span
            key={i}
            className={styles.petal}
            style={
              {
                left: `${(i * 37 + 6) % 98}%`,
                width: size,
                height: size * 1.25,
                background: COLOURS[i % COLOURS.length],
                animationDuration: `${duration}s`,
                animationDelay: `${-((i * 3.7) % duration)}s`,
                '--petal-sway': `${i % 2 ? 46 : -46}px`,
                '--petal-opacity': 0.5 + (i % 3) * 0.12,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
