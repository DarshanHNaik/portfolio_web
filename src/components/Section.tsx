import { ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, eyebrow, title, subtitle, children, className = '' }: SectionProps) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id={id} className={`relative py-20 md:py-28 ${className}`}>
      <div ref={ref} className="max-w-6xl mx-auto px-5">
        <div className="reveal text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-block rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sky-600">
            {eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-extrabold tracking-tight text-navy">{title}</h2>
          {subtitle && <p className="mt-4 text-navy-muted leading-relaxed">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
