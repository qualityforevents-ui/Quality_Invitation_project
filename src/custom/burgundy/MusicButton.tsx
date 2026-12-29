'use client';

/**
 * Turns the song off and on. Always on screen and filled in, because a guest who opens
 * this somewhere quiet has to find it at once.
 */
export function MusicButton({
  muted,
  onToggle,
  label,
}: {
  muted: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={muted}
      aria-label={label}
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid h-12 w-12 place-items-center rounded-full bg-inv-accent text-[#fff8ee] shadow-[0_6px_16px_rgba(110,20,35,0.35)] transition active:scale-95"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M9 17.5V6l10-2v11.5" />
        <circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" />
        <circle cx="16.5" cy="15.5" r="2.5" fill="currentColor" />
        {muted ? <path d="M3 3l18 18" strokeWidth="2.4" /> : null}
      </svg>
    </button>
  );
}
