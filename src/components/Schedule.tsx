import Section from './Section';
import { SCHEDULE, type ScheduleItem } from '../data/fest';
import { MapPin } from 'lucide-react';

function TimelineItem({ item, index }: { item: ScheduleItem; index: number }) {
  const isLeft = index % 2 === 0;
  return (
    <li className="relative md:grid md:grid-cols-2 md:gap-8">
      <div className={isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}>
        <div
          className="card-poster p-4"
          data-aos="fade-up"
        >
          <p className="font-heading text-sm font-extrabold text-teal">{item.time}</p>
          <h3 className="mt-0.5 font-heading text-base font-bold">{item.title}</h3>
          <p className="mt-1 text-sm text-ink/70">{item.desc}</p>
          <p className={`mt-2 flex items-center gap-1.5 text-xs font-medium text-ink/50 ${isLeft ? 'md:justify-end' : ''}`}>
            <MapPin size={13} /> {item.location}
          </p>
        </div>
      </div>
      <span className="absolute left-[-5px] top-6 hidden h-2.5 w-2.5 rounded-full border-2 border-ink bg-saffron md:block" />
    </li>
  );
}

export default function Schedule() {
  return (
    <Section id="schedule" tag="20 Dec, 9 to 6" title="How the day runs">
      <div className="relative">
        <span className="absolute left-[-1px] top-0 hidden h-full border-l-2 border-dotted border-ink/30 md:left-1/2 md:block" />
        <ol className="space-y-5 pl-6 md:space-y-6 md:pl-0">
          {SCHEDULE.map((item, i) => (
            <TimelineItem key={item.time} item={item} index={i} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
