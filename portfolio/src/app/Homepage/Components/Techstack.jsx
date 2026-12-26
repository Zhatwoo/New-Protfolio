'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiExpress,
  SiNodedotjs,
  SiSupabase,
  SiFirebase,
  SiPostgresql,
  SiGit,
  SiFigma,
  SiVercel,
  SiAmazon,
  SiAutodesk,
  SiArduino,
  SiRaspberrypi,
  SiFlutter,
  SiDart,
} from 'react-icons/si';
import { FiCpu } from 'react-icons/fi';
import Reveal from '../../Components/Reveal';

function Esp32Icon({ size = 24, color = 'currentColor', className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="3" width="20" height="18" rx="2" ry="2" />
      <path d="M7 7v10" />
      <path d="M12 7v10" />
      <path d="M17 7v10" />
      <path d="M9 3v2" />
      <path d="M15 3v2" />
      <path d="M9 21v-2" />
      <path d="M15 21v-2" />
    </svg>
  );
}

const techStack = [
  {
    category: 'Frontend',
    blurb: 'Interfaces, design systems, and cross-platform mobile UI.',
    technologies: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Flutter', icon: SiFlutter, color: '#54C5F8' },
      { name: 'Dart', icon: SiDart, color: '#0175C2' },
    ],
  },
  {
    category: 'Backend',
    blurb: 'APIs, authentication, and data layers for production apps.',
    technologies: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#FFFFFF' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#6B9BC3' },
    ],
  },
  {
    category: 'Tools & Deployment',
    blurb: 'Design handoff, version control, and shipping to the edge.',
    technologies: [
      { name: 'Git', icon: SiGit, color: '#F1502F' },
      { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
      { name: 'Vercel', icon: SiVercel, color: '#FFFFFF' },
      { name: 'AWS', icon: SiAmazon, color: '#FF9900' },
      { name: 'AutoCAD', icon: SiAutodesk, color: '#0696D7' },
    ],
  },
  {
    category: 'Hardware',
    blurb: 'Prototyping sensors, actuators, and hardware-to-web dashboards.',
    technologies: [
      { name: 'Arduino', icon: SiArduino, color: '#00A6A8' },
      { name: 'ESP32', icon: Esp32Icon, color: '#6CC24A' },
      { name: 'Circuits', icon: FiCpu, color: '#9CA3AF' },
      { name: 'Raspberry Pi', icon: SiRaspberrypi, color: '#E0507B' },
      { name: 'Sensors', icon: FiCpu, color: '#60A5FA' },
    ],
  },
];

export default function TechStack({ number = '03' }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const current = techStack[active];

  const onTabKeyDown = (event, index) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % techStack.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + techStack.length) % techStack.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = techStack.length - 1;
    setActive(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="techstack" className="relative py-20 sm:py-28 border-b border-line">
      <div className="wrap">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-[11px] text-accent">{number}</span>
              <span className="h-px w-8 bg-line-strong" />
              <span className="eyebrow">Toolbox</span>
            </div>
            <h2 className="display-xl text-[clamp(2.8rem,7vw,5.8rem)] text-ink">
              Tech I work{' '}
              <span className="serif-accent normal-case tracking-[-0.03em] text-soft">with</span>
            </h2>
          </div>
          <p className="text-sm text-muted max-w-xs leading-relaxed">
            Pick a lane. The stack shifts between web, mobile, and hardware depending on what the
            problem calls for.
          </p>
        </Reveal>

        <Reveal>
          <div
            role="tablist"
            aria-label="Technology categories"
            className="flex flex-wrap gap-2 border-b border-line pb-4 mb-8"
          >
            {techStack.map((stack, index) => {
              const isActive = index === active;
              return (
                <button
                  key={stack.category}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tech-tab-${index}`}
                  aria-selected={isActive}
                  aria-controls={`tech-panel-${index}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={`relative px-4 py-3 min-h-[44px] font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isActive ? 'text-bg' : 'text-soft hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tech-tab-pill"
                      className="absolute inset-0 bg-accent"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span className={isActive ? 'text-accent-ink/70' : 'text-muted'}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {stack.category}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.category}
              role="tabpanel"
              id={`tech-panel-${active}`}
              aria-labelledby={`tech-tab-${active}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-sm text-soft mb-6">{current.blurb}</p>
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-line border border-line">
                {current.technologies.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <li
                      key={tech.name}
                      className="group bg-bg p-5 sm:p-6 flex flex-col justify-between gap-8 transition-colors duration-300 hover:bg-surface-2 min-h-[140px]"
                    >
                      <Icon
                        size={30}
                        color={tech.color}
                        className="opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-soft group-hover:text-ink transition-colors">
                        {tech.name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
