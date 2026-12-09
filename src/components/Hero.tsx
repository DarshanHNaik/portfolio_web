import { Github, Linkedin, ArrowDown, Code2, Sparkles } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export default function Hero() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      {/* soft background decorations */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-sky-200/50 blur-3xl animate-float-slow" />
        <div className="absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full bg-sky-100 blur-3xl animate-float-slow [animation-delay:2s]" />
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-sky-50 blur-2xl" />
        <div className="absolute top-24 right-1/4 h-16 w-16 rounded-2xl bg-sky-200/60 rotate-12 animate-float-slow [animation-delay:1s]" />
        <div className="absolute bottom-32 left-10 h-10 w-10 rounded-full bg-sky-300/50 animate-float-slow [animation-delay:3s]" />
      </div>

      <div ref={ref} className="relative max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-14 items-center w-full">
        <div className="text-center md:text-left">
          <p className="reveal inline-flex items-center gap-2 rounded-full bg-white border border-sky-200 px-4 py-1.5 text-sm font-medium text-sky-600 shadow-sm">
            <Sparkles className="h-4 w-4" />
            Hello, I'm {profile.name}
          </p>
          <h1 className="reveal mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight text-navy [transition-delay:100ms]">
            Building the web,
            <br />
            <span className="text-gradient-sky">one project at a time.</span>
          </h1>
          <p className="reveal mt-6 text-lg text-navy-muted leading-relaxed max-w-lg mx-auto md:mx-0 [transition-delay:200ms]">
            A passionate {profile.role.split(' Student')[0]} student in my {profile.semester}, turning ideas into
            real-world web applications with React, Supabase, and a lot of curiosity.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center justify-center md:justify-start gap-4 [transition-delay:300ms]">
            <a
              href="#projects"
              className="group rounded-full bg-sky-400 px-7 py-3 font-semibold text-white shadow-lg shadow-sky-300/60 transition-all hover:bg-sky-500 hover:shadow-xl hover:-translate-y-0.5"
            >
              View My Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border-2 border-sky-300 bg-white px-7 py-3 font-semibold text-sky-600 transition-all hover:border-sky-400 hover:bg-sky-50 hover:-translate-y-0.5"
            >
              Get In Touch
            </a>
            <div className="flex items-center gap-3 sm:ml-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-full border border-sky-200 bg-white p-2.5 text-navy-soft shadow-sm transition-all hover:text-sky-600 hover:border-sky-400 hover:-translate-y-0.5"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-full border border-sky-200 bg-white p-2.5 text-navy-soft shadow-sm transition-all hover:text-sky-600 hover:border-sky-400 hover:-translate-y-0.5"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="reveal relative hidden md:flex justify-center [transition-delay:250ms]">
          <div className="relative w-full max-w-sm">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-sky-200 via-sky-100 to-white blur-sm" />
            <div className="relative rounded-[2rem] border border-sky-200 bg-white p-8 shadow-card animate-float-slow">
              <div className="flex items-center gap-2 mb-6">
                <span className="h-3 w-3 rounded-full bg-sky-300" />
                <span className="h-3 w-3 rounded-full bg-sky-200" />
                <span className="h-3 w-3 rounded-full bg-sky-100" />
                <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-sky-500">
                  <Code2 className="h-3.5 w-3.5" /> portfolio.tsx
                </span>
              </div>
              <div className="space-y-3 font-mono text-sm">
                <p className="text-navy-muted">
                  <span className="text-sky-500">const</span> <span className="text-navy">developer</span> = {'{'}
                </p>
                <p className="pl-5 text-navy-soft">
                  name: <span className="text-sky-600">'{profile.name}'</span>,
                </p>
                <p className="pl-5 text-navy-soft">
                  focus: <span className="text-sky-600">'Web Development'</span>,
                </p>
                <p className="pl-5 text-navy-soft">
                  stack: [<span className="text-sky-600">'React'</span>, <span className="text-sky-600">'Supabase'</span>],
                </p>
                <p className="pl-5 text-navy-soft">
                  learning: <span className="text-sky-600">'every single day'</span>,
                </p>
                <p className="text-navy-muted">{'}'};</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full bg-white border border-sky-200 p-3 text-sky-500 shadow-md transition-all hover:text-sky-600 hover:shadow-lg hover:translate-y-1"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
