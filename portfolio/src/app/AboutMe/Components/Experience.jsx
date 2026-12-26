'use client';

import Reveal from '../../Components/Reveal';

const experience = [
  {
    title: 'Software Developer',
    company: 'Inspire Holdings Inc.',
    period: 'July 2025 – July 2026',
    description:
      'Developed and maintained client-facing web applications with a focus on clean UI, full-stack delivery, and reliable deployments.',
    highlights: [
      'Built and maintained client-facing web applications using React and Next.js.',
      'Created responsive UI components with Tailwind CSS and managed deployments via Vercel.',
      'Collaborated with cross-functional teams on full-stack feature delivery using Git.',
    ],
  },
  {
    title: 'Intern, Robotics Department',
    company: "Dr. Yanga's Colleges Inc.",
    period: 'April – May 2025',
    description:
      'Supported robotics projects through embedded systems development, hardware integration, and programmed control logic.',
    highlights: [
      'Built embedded systems projects using Arduino, ESP32, and Raspberry Pi.',
      'Integrated sensors and hardware components with programmed control logic.',
    ],
  },
  {
    title: 'Intern, IT Support',
    company: 'Shaglani Trading Corp.',
    period: 'February – April 2025',
    description:
      'Provided technical support for office systems and assisted with documentation and basic network maintenance.',
    highlights: [
      'Handled technical support and system troubleshooting for office operations.',
      'Assisted with AutoCAD documentation and basic network maintenance tasks.',
    ],
  },
  {
    title: 'Self-Employed, Client-Based',
    company: 'Financial Market Fund Management',
    period: 'Ongoing',
    description:
      'Managed forex trading funds for clients using structured, risk-controlled strategies and technical market analysis.',
    highlights: [
      'Managed forex trading funds with structured, risk-controlled strategies for clients.',
      'Applied market and technical analysis for consistent fund performance.',
    ],
  },
  {
    title: 'Self-Employed',
    company: 'Computer Service',
    period: '2024',
    description: 'Provided PC repair, setup, and maintenance services to local individual clients.',
    highlights: ['Delivered PC repair, setup, and maintenance services for individual clients.'],
  },
  {
    title: 'Sales Assistant',
    company: 'Puregold',
    period: 'April – May 2022',
    description: 'Assisted customers and supported daily retail floor operations.',
    highlights: ['Assisted customers and supported daily retail floor operations.'],
  },
];

export default function Experience() {
  return (
    <section className="py-20 sm:py-28 border-b border-line">
      <div className="wrap">
        <Reveal className="mb-12 sm:mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-[11px] text-accent">04</span>
            <span className="h-px w-8 bg-line-strong" />
            <span className="eyebrow">Professional journey</span>
          </div>
          <h2 className="display-xl text-[clamp(2.8rem,6vw,5rem)] text-ink">
            Experience
          </h2>
        </Reveal>

        <div className="border-t border-line">
          {experience.map((job, index) => (
            <Reveal key={job.title + job.company} delay={Math.min(index * 0.04, 0.2)}>
              <article className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 sm:py-10 border-b border-line transition-colors duration-300 hover:bg-surface/50">
                <div className="md:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    {job.period}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <h3 className="display-xl text-2xl sm:text-3xl text-ink mb-2">{job.title}</h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-soft">
                    {job.company}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-soft mb-4">{job.description}</p>
                  {job.highlights?.length > 0 && (
                    <ul className="space-y-2">
                      {job.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                          <span className="mt-[7px] w-1 h-1 bg-accent shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
