'use client';

export default function Experience() {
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
      description:
        'Provided PC repair, setup, and maintenance services to local individual clients.',
      highlights: [
        'Delivered PC repair, setup, and maintenance services for individual clients.',
      ],
    },
    {
      title: 'Sales Assistant',
      company: 'Puregold',
      period: 'April – May 2022',
      description:
        'Assisted customers and supported daily retail floor operations.',
      highlights: [
        'Assisted customers and supported daily retail floor operations.',
      ],
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#0a0a0a] text-[#eaeaea] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-4">
            Experience
          </h2>
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest border-l-4 border-white inline-block pl-3">
            Professional journey
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[48px] top-0 bottom-0 w-px bg-white/10" />

          {experience.map((job, index) => (
            <div key={index} className="relative pl-16 mb-16 group">
              <div className="absolute left-[42px] top-3 w-4 h-4 rounded-full bg-white border-4 border-[#0a0a0a] z-10 group-hover:bg-[#b0b0b0] group-hover:border-[#b0b0b0] transition-colors" />

              <div className="border border-white/10 bg-white/5 p-8 rounded-none hover:border-white/30 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{job.title}</h3>
                    <p className="text-[#b0b0b0] text-sm font-bold uppercase tracking-widest mt-1">{job.company}</p>
                  </div>
                  <span className="text-[10px] font-black text-white uppercase tracking-widest border border-white/20 px-3 py-1">
                    {job.period}
                  </span>
                </div>
                <p className="text-[#a0a0a0] leading-relaxed mb-4">{job.description}</p>
                {job.highlights?.length > 0 && (
                  <ul className="space-y-3">
                    {job.highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-[#a0a0a0] leading-relaxed">
                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#b0b0b0] flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
