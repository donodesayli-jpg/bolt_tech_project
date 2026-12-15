# Project memory

## Product intent & audience

- TechUtsav 2026 — one-page responsive site for a college fest at Priyadarshini Bhagwati College of Engineering, 20 December 2026.
- Audience: students registering for competitions (Coding, Dance, Quiz, Robotics, Gaming, Singing); front-end only, no backend.

## Brand personality & voice

- Printed college-fest poster feel — hand-made, zine-like, explicitly not a SaaS template.
- Copy: plain, specific, student voice. Short sentences. No slogans (e.g. no "Where ideas meet celebration"). Invented stats removed; sample details labelled as samples. Success popup copy kept ("You're in!").

## Visual design & UX direction

- Light theme only: bg `#FFF6E5`, text navy `#1B1F3B`, accents saffron `#F28C28`, brick `#C8412B`, teal `#14746F`.
- Fonts: Bricolage Grotesque (headings), DM Sans (body).
- Poster styling: solid colors, 2px navy borders, hard offset shadows (4px 4px 0 navy), slightly rotated stickers/tags, dotted dividers, varied card sizes (some events span two columns).
- Layout: left-aligned headings, asymmetric two-column sections (about, register, FAQ use uneven splits); responsive to phone width.
- Hero: big left-aligned "TechUtsav 2026" heading, date/venue in stickers, crowd photo with thick border, slightly tilted.
- Marquee is a plain navy ticker — no glow.
- Animations limited to: subtle fade-up on scroll, small card hover shift.
- Banned styles: gradients, gradient text, glow, glassmorphism, neon, emoji icons, centered-everything layout.

## Decisions, constraints & rationale

- Data lives in arrays; reusable components; no backend — sample content only.
- Sections and features unchanged by redesign: sticky navbar (mobile hamburger), countdown to 2026-12-20 09:00 IST, timeline (9 AM–6 PM), 6 event cards, registration form (name/email/department/event) with validation + success modal, FAQ accordion, organiser contacts, footer.
- Per `.bolt/prompt`: JSX + Tailwind, lucide-react icons, `@/` alias, no extra UI packages unless needed.
- Production build passes.

## Open questions & assumptions

- Real photos, schedule items, contacts, FAQ content, and prize-pool details still pending; current values are samples and labelled as such in footer and registration section.
- Form submission is client-side only; backend integration not requested yet.