import { Heart } from './EnvelopeCover';
import { useText } from './language';

/** The month of the wedding with a heart on the day. */
export function MonthCalendar({ date, title }: { date: Date; title: string }) {
  const { t } = useText();
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  const eventDay = date.getUTCDate();
  const blanks = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 1) % 7;
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  return (
    <div className="mx-auto max-w-[19rem] font-inv-body text-inv-ink">
      <p className="text-lg text-inv-accent">{title}</p>
      <div className="mt-3 grid grid-cols-7 border-y border-inv-line py-2 text-sm text-inv-muted">
        {t.weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-y-1 text-[0.9375rem]">
        {Array.from({ length: blanks }, (_, i) => (
          <span key={`blank-${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => i + 1).map((day) =>
          day === eventDay ? (
            <span key={day} className="relative grid h-9 place-items-center font-bold text-[#fff8ee]">
              <Heart className="absolute h-10 w-10 text-inv-accent" />
              <span className="relative -mt-1">{day}</span>
            </span>
          ) : (
            <span key={day} className="grid h-9 place-items-center">
              {day}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
