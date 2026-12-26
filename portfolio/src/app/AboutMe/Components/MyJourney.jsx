'use client';

import Reveal from '../../Components/Reveal';

export default function MyJourney() {
  return (
    <section className="py-20 sm:py-28 border-b border-line">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-[11px] text-accent">01</span>
                <span className="h-px w-8 bg-line-strong" />
                <span className="eyebrow">The short version</span>
              </div>
              <h2 className="display-xl text-[clamp(2.8rem,6vw,5rem)] text-ink">
                My{' '}
                <span className="serif-accent normal-case tracking-[-0.03em] text-soft">journey</span>
              </h2>
              <p className="mt-5 eyebrow !tracking-[0.14em]">From hardware to software</p>
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-8">
            <Reveal delay={0.05}>
              <p className="text-xl sm:text-2xl leading-relaxed text-ink">
                I graduated with a Bachelor of Science in Computer Engineering from Dr. Yanga&apos;s
                Colleges Inc. Early on, my strengths leaned toward hardware — circuits, embedded systems,
                and hands-on builds.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg leading-relaxed text-soft">
                Through software development roles and internships, I expanded into modern web and mobile
                stacks, learning frameworks that became my core tools for building production-ready
                applications.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-base sm:text-lg leading-relaxed text-soft">
                Today I work across the full stack — React, Next.js, Node.js, Firebase, Supabase, and
                Flutter — while still applying my hardware background with Arduino, ESP32, and Raspberry
                Pi. That combination shapes how I design clean interfaces, maintainable systems, and
                practical solutions for real users.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
