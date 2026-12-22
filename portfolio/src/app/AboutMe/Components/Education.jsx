'use client';

export default function Education() {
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
    },
    {
      degree: 'Elementary Graduate',
      institution: 'Biñang 1st Elementary School',
      period: '2013 – 2014',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#0a0a0a] text-[#eaeaea] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-4">
            Education
          </h2>
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest border-l-4 border-white inline-block pl-3">
            Academic background
          </p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="border border-white/10 bg-white/5 p-8 rounded-none hover:border-white/30 transition-colors group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{edu.degree}</h3>
                  <p className="text-[#b0b0b0] text-sm font-bold uppercase tracking-widest mt-1">{edu.institution}</p>
                </div>
                <span className="text-[10px] font-black text-white uppercase tracking-widest border border-white/20 px-3 py-1">
                  {edu.period}
                </span>
              </div>
              {edu.description && (
                <p className="text-[#a0a0a0] leading-relaxed">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
