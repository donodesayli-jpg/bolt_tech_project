import Countdown from './Countdown';
import { EVENT } from '../data/fest';

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-24 border-b-2 border-ink bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="sticker bg-saffron text-sm -rotate-2" data-aos="fade-up">
            {EVENT.date} · {EVENT.hours}
          </span>

          <h1
            className="mt-5 font-heading text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            TechUtsav 2026
          </h1>

          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/80 sm:text-lg" data-aos="fade-up" data-aos-delay="150">
            One day of code, bots, quiz, dance and music at {EVENT.college}.
            Registration is free. Bring your college ID.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4" data-aos="fade-up" data-aos-delay="200">
            <a href="#register" className="btn-solid">
              Register free
            </a>
            <a href="#schedule" className="font-heading font-bold underline decoration-2 underline-offset-4 hover:text-brick">
              See the schedule
            </a>
          </div>

          <div className="mt-10">
            <Countdown />
          </div>
        </div>

        <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="200">
          <img
            src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1000&q=70&auto=format&fit=crop"
            alt="Crowd at a college fest"
            className="w-full rotate-1 rounded-lg border-2 border-ink object-cover shadow-hard-lg sm:aspect-[4/3]"
          />
          <p className="mt-3 inline-block rounded-md border-2 border-ink bg-teal px-3 py-1 text-xs font-bold text-cream shadow-hard-sm -rotate-1">
            {EVENT.venue}
          </p>
        </div>
      </div>
    </section>
  );
}
