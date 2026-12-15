import Section from './Section';
import { STATS, EVENT } from '../data/fest';

export default function About() {
  return (
    <Section id="about" tag="What is this" title="One day, the whole campus shows up">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5" data-aos="fade-up">
          <img
            src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1000&q=70&auto=format&fit=crop"
            alt="Students at a college fest"
            className="-rotate-1 rounded-lg border-2 border-ink object-cover shadow-hard sm:aspect-[4/3] sm:w-full"
          />
        </div>

        <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="100">
          <p className="text-base leading-relaxed sm:text-lg">
            TechUtsav is the annual techno-cultural fest of {EVENT.college}, run entirely by the
            student committee.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
            Labs turn into contest halls. The ground becomes a food court. The stage runs from
            quiz finals to a DJ night. Enter one event or spend the whole day moving between
            them.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`card-poster p-5 ${i % 2 === 0 ? 'rotate-[0.5deg]' : '-rotate-[0.5deg]'}`}
              >
                <p className="font-heading text-3xl font-extrabold text-brick">{s.value}</p>
                <p className="mt-1 font-heading text-sm font-bold">{s.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink/60">{s.note}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-ink/50">
            Sample figures shown. Final event list, prizes and timings will be updated closer to
            the fest.
          </p>
        </div>
      </div>
    </Section>
  );
}
