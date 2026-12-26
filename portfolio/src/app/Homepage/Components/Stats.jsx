'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Reveal from '../../Components/Reveal';

const stats = [
  {
    value: 13,
    suffix: '',
    label: 'Projects shipped',
    desc: 'Web platforms, mobile apps, and client sites — built and deployed.',
  },
  {
    value: 600,
    suffix: 'hrs',
    label: 'OJT hours logged',
    desc: 'Robotics lab work: embedded systems, assembly, and competition prep.',
  },
  {
    value: 2025,
    suffix: '',
    label: 'BSc Computer Engineering',
    desc: "Dr. Yanga's Colleges Inc. — circuits, hardware, and software.",
  },
];

const services = [
  'Frontend engineering',
  'Full-stack web apps',
  'Mobile apps (Flutter)',
  'IoT & embedded systems',
];

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return undefined;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, to, reduceMotion]);

  return (
    <span ref={ref}>
      {reduceMotion ? to : display}
      {suffix && <span className="text-xl sm:text-2xl ml-1 text-muted align-baseline">{suffix}</span>}
    </span>
  );
}

export default function Stats() {
  return (
    <section id="about" className="relative py-20 sm:py-28 border-b border-line bg-surface/30">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-[11px] text-accent">02</span>
              <span className="h-px w-8 bg-line-strong" />
              <span className="eyebrow">Profile</span>
            </div>

            <h2 className="display-xl text-[clamp(2.5rem,5.5vw,4.6rem)] text-ink mb-8">
              Engineer by training,{' '}
              <span className="serif-accent normal-case tracking-[-0.03em] text-soft">builder</span>{' '}
              by habit.
            </h2>

            <div className="space-y-5 text-base leading-relaxed text-soft max-w-xl">
              <p>
                I started with circuits and embedded systems, then moved into modern web and mobile
                development. Today I work across the full stack — React, Next.js, Node.js, Firebase,
                Supabase, and Flutter — while still reaching for Arduino, ESP32, and Raspberry Pi when a
                project needs to touch the physical world.
              </p>
              <p>
                What I care about is simple: interfaces that feel considered, code that stays
                maintainable, and products that solve a real problem for real people.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {services.map((service) => (
                <span
                  key={service}
                  className="px-3 py-1.5 border border-line font-mono text-[10px] uppercase tracking-[0.14em] text-soft"
                >
                  {service}
                </span>
              ))}
            </div>

            <Link href="/AboutMe" className="link-quiet group mt-9 text-sm">
              More about my background
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="lg:col-span-6 lg:pl-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-line border border-line">
              {stats.map((stat, index) => (
                <Reveal
                  key={stat.label}
                  delay={index * 0.08}
                  className="bg-bg p-6 sm:p-7 flex flex-col"
                >
                  <p className="font-mono text-4xl sm:text-[2.75rem] leading-none tracking-[-0.04em] text-ink">
                    <CountUp to={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-5 eyebrow !tracking-[0.14em] text-soft">{stat.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{stat.desc}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15} className="mt-6 border border-line p-6 sm:p-7 flex items-center justify-between gap-6">
              <div>
                <p className="eyebrow !text-[10px] mb-2">Currently</p>
                <p className="text-base text-ink">
                  Software Developer at Inspire Holdings Inc.
                </p>
                <p className="text-sm text-muted mt-1">
                  Shipping client web apps, with room for select freelance work.
                </p>
              </div>
              <span className="shrink-0 w-2.5 h-2.5 rounded-full bg-accent status-dot" aria-hidden="true" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
