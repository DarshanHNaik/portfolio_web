import { GraduationCap, Target, Lightbulb, Code2 } from 'lucide-react';
import Section from '@/components/Section';
import { profile } from '@/data/portfolio';

const highlights = [
  {
    icon: GraduationCap,
    title: '3rd Semester, B.Tech CSE',
    text: 'Studying Computer Science & Engineering with a focus on core fundamentals.',
  },
  {
    icon: Code2,
    title: 'Hands-On Builder',
    text: 'I learn best by building — from a C line editor to full-stack web platforms.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    text: 'I enjoy breaking down problems into clean, logical, working solutions.',
  },
  {
    icon: Target,
    title: 'Real-World Focus',
    text: 'Every project I make is aimed at solving a practical, everyday need.',
  },
];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title={
        <>
          Curious mind, <span className="text-gradient-sky">creative builder</span>
        </>
      }
      className="bg-gradient-to-b from-white via-sky-50 to-white"
    >
      <div className="grid lg:grid-cols-5 gap-10 items-start">
        <div className="reveal lg:col-span-3 space-y-5 text-lg leading-relaxed text-navy-soft">
          <p>
            I'm {profile.name}, a Computer Science & Engineering student currently in my {profile.semester}. What
            started as curiosity about how websites work has grown into a genuine passion for{' '}
            <span className="font-semibold text-navy">programming, web development, and problem-solving</span>.
          </p>
          <p>
            I love taking an idea from a blank screen to a working application people can actually use. That's what
            drove me to build a sports club management platform, a ticket booking system, and a college finder — each
            one taught me something new about React, Supabase, and writing code that lasts.
          </p>
          <p>
            Right now I'm deepening my understanding of data structures, full-stack development, and clean code. My
            goal is simple: keep building, keep learning, and grow into an engineer who creates products that matter.
          </p>
        </div>

        <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="reveal group flex items-start gap-4 rounded-2xl border border-sky-100 bg-white p-5 shadow-card transition-all hover:shadow-cardHover hover:-translate-y-1 hover:border-sky-300"
            >
              <span className="shrink-0 rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-sky-500 transition-colors group-hover:bg-sky-400 group-hover:text-white">
                <h.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display font-bold text-navy">{h.title}</h3>
                <p className="mt-1 text-sm text-navy-muted leading-relaxed">{h.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
