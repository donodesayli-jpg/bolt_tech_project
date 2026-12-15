import Section from './Section';
import { COMPETITIONS } from '../data/fest';

export default function Competitions() {
  return (
    <Section id="events" tag="Six events" title="Pick your event">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {COMPETITIONS.map((c, i) => (
          <article
            key={c.title}
            className={`card-poster group flex h-full flex-col overflow-hidden ${
              c.wide ? 'sm:col-span-2 lg:col-span-2' : ''
            } ${i % 2 === 0 ? 'rotate-[0.4deg]' : '-rotate-[0.4deg]'}`}
            data-aos="fade-up"
          >
            <div className={`overflow-hidden border-b-2 border-ink ${c.wide ? 'h-44' : 'h-36'}`}>
              <img
                src={c.img}
                alt={c.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2">
                <h3 className="font-heading text-xl font-extrabold">{c.title}</h3>
                <span className="rounded-full border-2 border-ink bg-saffron px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">
                  Event {i + 1}
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{c.desc}</p>
              <a
                href="#register"
                className="mt-4 font-heading text-sm font-bold underline decoration-2 underline-offset-4 hover:text-brick"
              >
                Enter {c.title}
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
