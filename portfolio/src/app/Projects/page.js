'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import ProjectModal from '../Components/ProjectModal';
import Reveal from '../Components/Reveal';
import { projects } from '../data/projects';

const types = ['All', 'Web App', 'Website', 'Mobile App'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.type === filter)),
    [filter]
  );

  const countFor = (type) =>
    type === 'All' ? projects.length : projects.filter((project) => project.type === type).length;

  // Deep link: /Projects?project=3 opens that project's brief
  useEffect(() => {
    const requested = Number(new URLSearchParams(window.location.search).get('project'));
    if (!requested) return undefined;
    const match = projects.find((project) => project.id === requested);
    if (!match) return undefined;
    const timer = setTimeout(() => {
      setSelected(match);
      setFilter('All');
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const closeModal = () => {
    setSelected(null);
    if (window.location.search.includes('project=')) {
      window.history.replaceState(null, '', '/Projects');
    }
  };

  const handleSpotlight = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <main className="min-h-screen bg-bg text-ink">
      <PageHeader
        index="01"
        label="Archive"
        title="Work"
        serif="archive"
        description="Thirteen shipped projects across full-stack platforms, client websites, and mobile — each one a real problem, designed and built end to end."
        meta={[
          { label: 'Projects', value: '13' },
          { label: 'Disciplines', value: 'Web · Mobile · Sites' },
          { label: 'Core stack', value: 'Next.js · React · Flutter' },
        ]}
      />

      <section className="py-14 sm:py-20">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
              {types.map((type) => {
                const isActive = filter === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFilter(type)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] border font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'border-accent bg-accent text-accent-ink'
                        : 'border-line text-soft hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    {type}
                    <span className={isActive ? 'text-accent-ink/70' : 'text-muted'}>
                      {String(countFor(type)).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="eyebrow !tracking-[0.14em] whitespace-nowrap">
              Showing {String(filtered.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </p>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onMouseMove={handleSpotlight}
                  className="spotlight group relative flex flex-col border border-line bg-surface/60 transition-colors duration-300 hover:border-line-strong hover:bg-surface"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="absolute inset-0 z-10 cursor-pointer"
                    aria-label={`Open details for ${project.title}`}
                  />

                  <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg pointer-events-none">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent opacity-70" />
                    <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80">
                      {String(project.id).padStart(2, '0')}
                    </span>
                    <span className="absolute top-3.5 right-3.5 border border-ink/20 bg-bg/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink backdrop-blur-sm">
                      {project.type}
                    </span>
                    <span className="absolute inset-0 hidden sm:flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 bg-accent text-accent-ink px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                        Open brief
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6 pointer-events-none">
                    <div className="flex items-start justify-between gap-4 mb-2.5">
                      <h2 className="display-xl text-[1.65rem] sm:text-3xl text-ink transition-colors duration-300 group-hover:text-accent">
                        {project.title}
                      </h2>
                      <span
                        className="mt-1 inline-flex items-center justify-center w-8 h-8 shrink-0 border border-line text-muted transition-all duration-300 group-hover:border-accent group-hover:text-accent"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-soft mb-5">{project.short}</p>

                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 border border-line font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-2 py-1 font-mono text-[10px] text-muted">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="border-t border-line py-16 sm:py-20">
        <Reveal className="wrap flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="eyebrow mb-4">Next step</p>
            <h2 className="display-xl text-[clamp(2.4rem,6vw,4.8rem)] text-ink max-w-2xl">
              Have something similar{' '}
              <span className="serif-accent normal-case tracking-[-0.03em] text-soft">in mind?</span>
            </h2>
          </div>
          <Link href="/Contacts" className="btn btn-primary group shrink-0">
            Start a project
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>

      <ProjectModal project={selected} onClose={closeModal} />
    </main>
  );
}
