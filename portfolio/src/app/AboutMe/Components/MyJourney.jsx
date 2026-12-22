'use client';

export default function MyJourney() {
  return (
    <section className="py-24 sm:py-32 bg-[#0a0a0a] text-[#eaeaea] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-4">
            My Journey
          </h2>
          <p className="text-[#a0a0a0] text-sm font-bold uppercase tracking-widest border-l-4 border-white inline-block pl-3">
            From hardware to software
          </p>
        </div>

        <div className="space-y-10 max-w-3xl">
          <p className="text-lg sm:text-xl text-[#a0a0a0] leading-relaxed">
            I graduated with a Bachelor of Science in Computer Engineering from Dr. Yanga&apos;s Colleges Inc.
            Early on, my strengths leaned toward hardware — circuits, embedded systems, and hands-on builds.
            Through software development roles and internships, I expanded into modern web and mobile stacks,
            learning frameworks that became my core tools for building production-ready applications.
          </p>
          <p className="text-lg sm:text-xl text-[#a0a0a0] leading-relaxed">
            Today I work across the full stack — React, Next.js, Node.js, Firebase, Supabase, and Flutter —
            while still applying my hardware background with Arduino, ESP32, and Raspberry Pi.
            That combination of software and engineering continues to shape how I design clean interfaces,
            maintainable systems, and practical solutions for real users.
          </p>
        </div>
      </div>
    </section>
  );
}
