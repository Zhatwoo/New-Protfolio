'use client';

import Reveal from '../../Components/Reveal';

const education = [
  {
    degree: 'Bachelor of Science in Computer Engineering',
    institution: "Dr. Yanga's Colleges Inc.",
    period: '2024 – 2025',
    description:
      'Focused on circuits, electronics, software engineering, and hardware systems — bridging embedded technology with modern software development.',
  },
  {
    degree: 'Senior High School Graduate',
    institution: 'Sta. Maria National High School',
    period: '2019 – 2020',
    description: 'General Academic Strand (GAS).',
  },
  {
    degree: 'Junior High School Graduate',
    institution: 'Lolomboy National High School',
    period: '2017 – 2018',
    description: '',
  },
  {
    degree: 'Elementary Graduate',
    institution: 'Biñang 1st Elementary School',
    period: '2013 – 2014',
    description: '',
  },
];

export default function Education() {
  return (
    <section className="py-20 sm:py-28 border-b border-line">
      <div className="wrap">
        <Reveal className="mb-12 sm:mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-[11px] text-accent">05</span>
            <span className="h-px w-8 bg-line-strong" />
            <span className="eyebrow">Academic background</span>
          </div>
          <h2 className="display-xl text-[clamp(2.8rem,6vw,5rem)] text-ink">Education</h2>
        </Reveal>

        <div className="border-t border-line">
          {education.map((edu, index) => (
            <Reveal key={edu.degree} delay={Math.min(index * 0.05, 0.2)}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-7 border-b border-line">
                <p className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {edu.period}
                </p>
                <div className="md:col-span-9">
                  <h3 className="display-xl text-xl sm:text-2xl text-ink">{edu.degree}</h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-soft">
                    {edu.institution}
                  </p>
                  {edu.description && (
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                      {edu.description}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
