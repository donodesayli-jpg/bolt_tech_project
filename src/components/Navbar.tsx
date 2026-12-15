import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, EVENT } from '../data/fest';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#home" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-saffron font-heading text-sm font-extrabold shadow-hard-sm">
            TU
          </div>
          <span className="font-heading text-lg font-extrabold sm:text-xl">TechUtsav '26</span>
        </a>

        <ul className="hidden items-center gap-5 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-medium hover:text-brick">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#register" className="btn-solid px-4 py-2 text-sm">
              Register
            </a>
          </li>
        </ul>

        <button
          className="rounded-md border-2 border-ink bg-white p-1.5 shadow-hard-sm md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t-2 border-ink bg-cream px-4 pb-4 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md border-2 border-transparent px-3 py-2.5 font-medium hover:border-ink hover:bg-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 px-3 text-sm text-ink/70">{EVENT.date} · {EVENT.venue}</p>
        </div>
      )}
    </header>
  );
}
