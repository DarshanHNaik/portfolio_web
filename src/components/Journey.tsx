import { Route, CheckCircle2 } from 'lucide-react';
import Section from '@/components/Section';
import { journey } from '@/data/portfolio';

export default function Journey() {
  return (
    <Section
      id="journey"
      eyebrow="Learning Journey"
      title={
        <>
          Where I've been and <span className="text-gradient-sky">where I'm heading</span>
        </>
      }
      subtitle="Learning never stops — here's the path I'm on."
      className="bg-gradient-to-b from-white via-sky-50 to-white"
    >
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-5 md:left-1/2 top-2 bottom-2 w-0.5 -translate-x-0 md:-translate-x-1/2 bg-gradient-to-b from-sky-200 via-sky-300 to-sky-100 rounded-full" />

        <div className="space-y-10">
          {journey.map((step, i) => (
            <div
              key={step.title}
              className={`reveal relative flex flex-col md:flex-row gap-6 md:gap-0 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className="hidden md:block md:w-1/2" />
              <span className="absolute left-5 md:left-1/2 top-8 -translate-x-1/2 z-10 rounded-full bg-sky-400 p-2 text-white shadow-lg shadow-sky-300/60">
                <Route className="h-4 w-4" />
              </span>

              <div
                className={`ml-14 md:ml-0 md:w-1/2 ${
                  i % 2 === 0 ? 'md:pl-12' : 'md:pr-12'
                } rounded-2xl border border-sky-100 bg-white p-6 shadow-card transition-all hover:shadow-cardHover hover:-translate-y-1`}
              >
                <span className="inline-block rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-semibold text-sky-600">
                  {step.period}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy">{step.title}</h3>
                <p className="text-sm font-medium text-sky-500">{step.subtitle}</p>
                <ul className="mt-3 space-y-2">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-navy-muted leading-relaxed">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
