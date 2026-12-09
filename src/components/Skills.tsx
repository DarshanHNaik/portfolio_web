import Section from '@/components/Section';
import { skillCategories, skillDetails } from '@/data/portfolio';

const categoryAccents: Record<string, string> = {
  'Programming Languages': 'from-sky-400 to-sky-600',
  'Web Development': 'from-sky-300 to-sky-500',
  'Tools & Platforms': 'from-sky-500 to-sky-700',
};

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={
        <>
          My <span className="text-gradient-sky">technical toolkit</span>
        </>
      }
      subtitle="The languages, frameworks, and tools I use to bring ideas to life — and how comfortable I am with each one."
      className="bg-sky-50"
    >
      <div className="grid md:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="reveal rounded-3xl border border-sky-100 bg-white p-7 shadow-card transition-all hover:shadow-cardHover hover:-translate-y-1"
          >
            <h3
              className={`inline-block rounded-full bg-gradient-to-r ${
                categoryAccents[category.title] ?? 'from-sky-400 to-sky-600'
              } px-4 py-1.5 text-sm font-semibold text-white shadow-sm`}
            >
              {category.title}
            </h3>
            <ul className="mt-6 space-y-5">
              {category.skills.map((skill) => {
                const detail = skillDetails[skill];
                return (
                  <li key={skill} className="group">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-navy">{skill}</span>
                      <span className="text-xs font-medium text-sky-500">{detail?.level}%</span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-sky-50 border border-sky-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${
                          categoryAccents[category.title] ?? 'from-sky-400 to-sky-600'
                        } transition-[width] duration-1000 ease-out group-hover:brightness-110`}
                        style={{ width: `${detail?.level ?? 50}%` }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-navy-muted">{detail?.note}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
