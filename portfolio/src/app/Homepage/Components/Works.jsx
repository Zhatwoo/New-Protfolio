'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { featuredProjects } from '../../data/projects';
import ProjectModal from '../../Components/ProjectModal';
import Reveal from '../../Components/Reveal';

export default function Works() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const activeProject = featuredProjects[activeIndex];

  const handleSpotlight = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <section id="works" className="relative py-20 sm:py-28 border-b border-line">
      <div className="wrap">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-[11px] text-accent">01</span>
              <span className="h-px w-8 bg-line-strong" />
              <span className="eyebrow">Selected work</span>
            </div>
            <h2 className="display-xl text-[clamp(2.8rem,7vw,5.8rem)] text-ink">
              Things I&apos;ve{' '}
              <span className="serif-accent normal-case tracking-[-0.03em] text-soft">shipped</span>
            </h2>
          </div>
          <Link href="/Projects" className="link-quiet shrink-0 text-sm group">
            All {featuredProjects.length > 0 ? '13' : ''} projects
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-7" y={18}>
            <ul className="border-t border-line">
              {featuredProjects.map((project, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={project.id} className="border-b border-line">
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onClick={() => setSelected(project)}
                      aria-label={`View details for ${project.title}`}
                      className="group w-full text-left py-6 sm:py-7 flex items-center gap-4 sm:gap-6 cursor-pointer"
                    >
                      <span
                        className={`font-mono text-[11px] w-7 shrink-0 transition-colors ${
                          isActive ? 'text-accent' : 'text-muted'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="flex-1 min-w-0">
                        <span
                          className={`block display-xl text-[clamp(1.7rem,4vw,3rem)] leading-[0.95] transition-colors duration-300 ${
                            isActive ? 'text-ink' : 'text-soft group-hover:text-ink'
                          }`}
                        >
                          {project.title}
                        </span>
                        <span className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                          <span>{project.type}</span>
                          <span className="w-1 h-1 rounded-full bg-line-strong" />
                          <span>{project.role}</span>
                          <span className="w-1 h-1 rounded-full bg-line-strong" />
                          <span>{project.year}</span>
                        </span>
                        <span className="lg:hidden block mt-3 text-sm text-soft leading-relaxed">
                          {project.short}
                        </span>
                      </span>

                      <span className="relative hidden sm:block w-24 h-16 shrink-0 overflow-hidden border border-line lg:hidden">
                        <img
                          src={project.image}
                          alt=""
                          className="w-full h-full object-cover object-top"
                          loading="lazy"
                        />
                      </span>

                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 shrink-0 border transition-all duration-300 ${
                          isActive
                            ? 'border-accent text-accent -rotate-0'
                            : 'border-line text-muted group-hover:border-line-strong group-hover:text-ink'
                        }`}
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 eyebrow !tracking-[0.14em] hidden lg:block">
              Hover to preview · Click to open the full brief
            </p>
          </Reveal>

          <Reveal className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28" delay={0.1}>
            <div className="spotlight border border-line bg-surface" onMouseMove={handleSpotlight}>
              <div className="group relative aspect-[4/3] overflow-hidden bg-bg border-b border-line">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeProject.id}
                    src={activeProject.image}
                    alt={`${activeProject.title} preview`}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                </AnimatePresence>
                <span className="absolute top-4 left-4 bg-bg/85 border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink backdrop-blur-sm">
                  {activeProject.type}
                </span>
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-accent text-accent-ink px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] opacity-0 translate-y-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none">
                  Open brief
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28 }}
                  >
                    <h3 className="display-xl text-2xl text-ink mb-3">{activeProject.title}</h3>
                    <p className="text-sm leading-relaxed text-soft min-h-[4.5rem]">
                      {activeProject.short}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {activeProject.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 border border-line font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setSelected(activeProject)}
                  className="mt-7 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink hover:text-accent transition-colors cursor-pointer"
                >
                  Open project brief
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
