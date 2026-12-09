import { Trophy, Ticket, GraduationCap, Code2, ExternalLink, Github } from 'lucide-react';
import Section from '@/components/Section';
import { projects } from '@/data/portfolio';

const iconMap = {
  trophy: Trophy,
  ticket: Ticket,
  graduation: GraduationCap,
  code: Code2,
};

const gradients = [
  'from-sky-400 to-sky-600',
  'from-sky-500 to-sky-700',
  'from-sky-300 to-sky-500',
  'from-sky-400 to-sky-700',
];

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={
        <>
          Things I've <span className="text-gradient-sky">built and shipped</span>
        </>
      }
      subtitle="Real applications solving real problems — each project sharpened my skills a little more."
    >
      <div className="grid sm:grid-cols-2 gap-7">
        {projects.map((project, i) => {
          const Icon = iconMap[project.icon];
          return (
            <article
              key={project.title}
              className="reveal group relative flex flex-col rounded-3xl border border-sky-100 bg-white p-7 shadow-card transition-all duration-300 hover:shadow-cardHover hover:-translate-y-1.5 hover:border-sky-300"
              style={{ transitionDelay: `${(i % 2) * 80}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`rounded-2xl bg-gradient-to-br ${gradients[i % gradients.length]} p-3.5 text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="rounded-full border border-sky-200 p-2.5 text-navy-soft transition-all hover:border-sky-400 hover:text-sky-600 hover:-translate-y-0.5"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    className="rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-medium text-sky-600"
                    title="Repository coming soon"
                  >
                    In Progress
                  </span>
                )}
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-navy">{project.title}</h3>
              <p className="mt-2.5 flex-1 text-navy-muted leading-relaxed">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-semibold text-sky-600 transition-colors group-hover:bg-sky-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700"
                >
                  View Project <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </article>
          );
        })}
      </div>

      <p className="reveal mt-10 text-center text-sm text-navy-muted">
        Want to see the code? Check out my{' '}
        <a
          href="https://github.com/DarshanHNaik"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-sky-600 underline decoration-sky-300 underline-offset-4 hover:text-sky-700"
        >
          GitHub profile
        </a>
        .
      </p>
    </Section>
  );
}
