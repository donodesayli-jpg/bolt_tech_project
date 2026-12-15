import { useState } from 'react';
import Section from './Section';
import { DEPARTMENTS, EVENT_OPTIONS } from '../data/fest';
import { PartyPopper, X } from 'lucide-react';

type Form = { name: string; email: string; department: string; event: string };
type Errors = Partial<Record<keyof Form, string>>;

const EMPTY: Form = { name: '', email: '', department: '', event: '' };

function validate(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 3) e.name = 'Enter your full name (at least 3 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter a valid email address.';
  if (!f.department) e.department = 'Pick your department.';
  if (!f.event) e.event = 'Pick an event.';
  return e;
}

const inputCls =
  'w-full rounded-md border-2 border-ink bg-white px-4 py-2.5 text-sm text-ink placeholder-ink/40 outline-none shadow-hard-sm focus:bg-cream';

export default function Registration() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSuccess(true);
      setForm(EMPTY);
    }
  };

  return (
    <Section id="register" tag="Free entry" title="Register">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5" data-aos="fade-up">
          <p className="text-base leading-relaxed sm:text-lg">
            Fill this in and we will email your pass. One form per person. You can enter more
            than one event.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink/60">
            Sample form for now — submissions are not stored yet. The committee will email you
            directly once registration goes live.
          </p>
        </div>

        <form
          onSubmit={submit}
          noValidate
          className="rounded-lg border-2 border-ink bg-white p-6 shadow-hard sm:p-8 lg:col-span-7"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="mb-1.5 block text-sm font-bold">Full name</label>
              <input id="name" type="text" placeholder="Aarav Kulkarni" value={form.name} onChange={set('name')} className={inputCls} />
              {errors.name && <p className="mt-1.5 text-xs font-bold text-brick">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-bold">Email</label>
              <input id="email" type="email" placeholder="you@college.edu" value={form.email} onChange={set('email')} className={inputCls} />
              {errors.email && <p className="mt-1.5 text-xs font-bold text-brick">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="department" className="mb-1.5 block text-sm font-bold">Department</label>
              <select id="department" value={form.department} onChange={set('department')} className={inputCls}>
                <option value="">Select</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              {errors.department && <p className="mt-1.5 text-xs font-bold text-brick">{errors.department}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="event" className="mb-1.5 block text-sm font-bold">Event</label>
              <select id="event" value={form.event} onChange={set('event')} className={inputCls}>
                <option value="">Select</option>
                {EVENT_OPTIONS.map((ev) => (
                  <option key={ev} value={ev}>{ev}</option>
                ))}
              </select>
              {errors.event && <p className="mt-1.5 text-xs font-bold text-brick">{errors.event}</p>}
            </div>
          </div>

          <button type="submit" className="btn-solid mt-7 w-full">
            Submit registration
          </button>
        </form>
      </div>

      {success && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-sm rotate-1 rounded-lg border-2 border-ink bg-cream p-8 text-center shadow-hard-lg" data-aos="fade-up">
            <button
              onClick={() => setSuccess(false)}
              className="absolute right-3 top-3 rounded-md border-2 border-ink bg-white p-1 shadow-hard-sm"
              aria-label="Close"
            >
              <X size={16} />
            </button>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md border-2 border-ink bg-saffron shadow-hard-sm">
              <PartyPopper size={26} />
            </div>
            <h3 className="mt-5 font-heading text-2xl font-extrabold">You're in!</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Your entry is noted. Watch your inbox for the pass and your event slots.
            </p>
            <button onClick={() => setSuccess(false)} className="btn-solid mt-6 px-6 py-2 text-sm">
              Done
            </button>
          </div>
        </div>
      )}
    </Section>
  );
}
