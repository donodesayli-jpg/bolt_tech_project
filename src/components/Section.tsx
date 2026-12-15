import type { ReactNode } from 'react';

export default function Section({
  id,
  tag,
  title,
  children,
  className = '',
}: {
  id: string;
  tag: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-14 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl sm:mb-12" data-aos="fade-up">
          <span className="sticker bg-teal text-sm text-cream -rotate-1">{tag}</span>
          <h2 className="mt-4 text-left font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            {title}
          </h2>
          <div className="dotted-divider mt-6" />
        </div>
        {children}
      </div>
    </section>
  );
}
