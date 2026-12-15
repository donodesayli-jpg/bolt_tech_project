import { useEffect, useState } from 'react';

const TARGET = new Date('2026-12-20T09:00:00+05:30').getTime();

type Parts = { days: number; hours: number; mins: number; secs: number };

function getTimeLeft(): Parts {
  const diff = Math.max(0, TARGET - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    mins: Math.floor(diff / 60_000) % 60,
    secs: Math.floor(diff / 1000) % 60,
  };
}

export default function Countdown() {
  const [t, setT] = useState<Parts>(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setT(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const cells: Array<[number, string]> = [
    [t.days, 'Days'],
    [t.hours, 'Hours'],
    [t.mins, 'Mins'],
    [t.secs, 'Secs'],
  ];

  return (
    <div className="flex gap-3" data-aos="fade-up" data-aos-delay="150">
      {cells.map(([v, label]) => (
        <div
          key={label}
          className="flex w-[72px] flex-col items-center rounded-md border-2 border-ink bg-white py-3 shadow-hard-sm sm:w-20"
        >
          <span className="font-heading text-2xl font-extrabold tabular-nums sm:text-3xl">
            {String(v).padStart(2, '0')}
          </span>
          <span className="mt-0.5 text-[11px] font-medium uppercase tracking-widest text-ink/60">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
