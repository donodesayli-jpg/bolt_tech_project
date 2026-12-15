import { EVENT } from '../data/fest';

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-saffron font-heading text-sm font-extrabold shadow-hard-sm">
              TU
            </div>
            <span className="font-heading text-xl font-extrabold">TechUtsav '26</span>
          </div>
          <p className="max-w-xs text-sm text-ink/70 sm:text-right">
            {EVENT.college} · {EVENT.date} · {EVENT.venue}
          </p>
        </div>

        <div className="dotted-divider mt-6" />

        <div className="mt-4 flex flex-col gap-2 text-xs text-ink/60 sm:flex-row sm:justify-between">
          <p>Sample details shown — final event list, prizes and contacts will be updated closer to the fest.</p>
          <p>Run by the TechUtsav student committee.</p>
        </div>
      </div>
    </footer>
  );
}
