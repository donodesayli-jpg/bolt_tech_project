import { useState } from 'react';
import Section from './Section';
import { FAQS, CONTACTS } from '../data/fest';
import { ChevronDown, Phone } from 'lucide-react';

export default function FaqContacts() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <Section id="faq" tag="Before you ask" title="Questions and who to call">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7" data-aos="fade-up">
          <div className="space-y-3">
            {FAQS.map((f, i) => {
              const open = openIdx === i;
              return (
                <div
                  key={f.q}
                  className={`rounded-md border-2 border-ink bg-white transition-colors ${open ? 'shadow-hard' : 'shadow-hard-sm'}`}
                >
                  <button
                    onClick={() => setOpenIdx(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
                  >
                    <span className="font-heading text-sm font-bold sm:text-base">{f.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-200 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 text-sm leading-relaxed text-ink/70">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="100">
          <div className="rounded-lg border-2 border-ink bg-teal p-6 shadow-hard -rotate-1">
            <h3 className="font-heading text-lg font-extrabold text-cream">Organiser contacts</h3>
            <p className="mt-1 text-xs text-cream/80">
              Sample numbers. Call between 10 AM and 6 PM on working days.
            </p>
            <div className="mt-5 space-y-4">
              {CONTACTS.map((c) => (
                <div key={c.name} className="rounded-md border-2 border-ink bg-cream p-4 shadow-hard-sm">
                  <p className="font-heading text-sm font-extrabold">{c.name}</p>
                  <p className="text-xs text-ink/60">{c.role}</p>
                  <a
                    href={`tel:${c.phone.replace(/\s/g, '')}`}
                    className="mt-1 flex items-center gap-1.5 text-sm font-bold text-teal hover:text-brick"
                  >
                    <Phone size={14} /> {c.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
