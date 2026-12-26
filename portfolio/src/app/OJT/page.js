'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import Reveal from '../Components/Reveal';

const hourLogs = [
  { month: 'February', hours: 16 },
  { month: 'March', hours: 104 },
  { month: 'April', hours: 144 },
  { month: 'May', hours: 160 },
  { month: 'June', hours: 152 },
  { month: 'July', hours: 24 },
];

const totalHours = hourLogs.reduce((sum, log) => sum + log.hours, 0);

const journey = [
  {
    id: 1,
    date: 'April 23, 2025',
    title: 'Alab Tour Guidance & Exhibit Maintenance',
    description:
      'Supported guest tours at the Alab innovation space and performed routine maintenance on the hologram fan stand within the robotics exhibit area.',
    tags: ['Tour Support', 'Exhibit Maintenance'],
    images: ['/ojt/1000000085.jpg'],
  },
  {
    id: 2,
    date: 'April 24, 2025',
    title: 'Aquarium Assembly for Competition',
    description:
      'Assembled the aquarium enclosure prepared for an upcoming robotics competition, ensuring structural fit and readiness for system integration.',
    tags: ['Assembly', 'Competition Prep'],
    images: ['/ojt/1000000116.jpg'],
  },
  {
    id: 3,
    date: 'April 25, 2025',
    title: 'Blue Ocean Post-Test Recovery',
    description:
      'Conducted maintenance and inspection on the Blue Ocean robot following underwater testing, addressing issues identified after the unit sank during trials.',
    tags: ['Blue Ocean', 'Diagnostics'],
    images: ['/ojt/1000000124.jpg'],
  },
  {
    id: 4,
    date: 'April 28, 2025',
    title: 'Aquarium Disassembly & Packing Prep',
    description:
      'Dismantled the aquarium setup and prepared components for packing ahead of shipment for the robotics competition in Greece.',
    tags: ['Logistics', 'Greece Competition'],
    images: ['/ojt/1000000302.jpg'],
  },
  {
    id: 5,
    date: 'April 29, 2025',
    title: 'Competition Packing & Metanoia Hand Build',
    description:
      'Packed competition materials, validated Arduino and PCA board functionality, and began assembling Metanoia’s robotic hand.',
    tags: ['Arduino', 'PCA Board', 'Metanoia'],
    images: ['/ojt/1000000334.jpg', '/ojt/1000000333.jpg', '/ojt/1000000337.jpg'],
  },
  {
    id: 6,
    date: 'May 2, 2025',
    title: 'Metanoia Hand System Maintenance',
    description:
      'Performed detailed maintenance on Metanoia’s hand assembly, reviewing servo placement, cable routing, and mechanical integrity.',
    tags: ['Metanoia', 'Mechatronics'],
    images: ['/ojt/1000000361.jpg'],
  },
  {
    id: 7,
    date: 'May 5, 2025',
    title: 'Lower Limb & Servo Maintenance',
    description:
      'Maintained Metanoia’s foot assemblies and servo motors, focusing on alignment, hardware reliability, and motion readiness.',
    tags: ['Actuators', 'Mechanical Systems'],
    images: ['/ojt/1000000381.jpg', '/ojt/1000000376.jpg'],
  },
  {
    id: 8,
    date: 'May 6, 2025',
    title: 'Right-Hand Motion Sequence Development',
    description:
      'Developed the action sequence firmware for Metanoia’s right hand, translating intended gestures into controlled servo movements.',
    tags: ['Embedded Software', 'Motion Control'],
    images: ['/ojt/1000000383.jpg'],
  },
  {
    id: 9,
    date: 'May 8, 2025',
    title: 'Bilateral Hand Control Refinement',
    description:
      'Debugged and refined control code for both Metanoia hands to improve synchronization, response accuracy, and overall gesture performance.',
    tags: ['Debugging', 'Dual-Hand Control'],
    images: ['/ojt/IMG_4327.jpeg'],
  },
  {
    id: 10,
    date: 'May 9, 2025',
    title: 'Right-Hand Finger Orientation Calibration',
    description:
      'Finalized finger orientation on Metanoia’s right hand, calibrating joint alignment for consistent and natural motion paths.',
    tags: ['Calibration', 'Precision Assembly'],
    images: [
      '/ojt/att.pX2AnleVY6kgrZcjT9V48zpnuKBv8oDxPUYjYB0LBNM.jpeg',
      '/ojt/IMG_4329.png',
    ],
  },
  {
    id: 11,
    date: 'May 13, 2025',
    title: 'Motor Wheel Redesign',
    description:
      'Redesigned the motor wheel component to improve mechanical fit, durability, and drive performance within the Metanoia system.',
    tags: ['Mechanical Design', 'Iteration'],
    images: ['/ojt/att.J4IAMQaKfEsEQnu0xet4_KSgayQ-NnVdDEkR_hna0PE.jpeg'],
  },
  {
    id: 12,
    date: 'May 14, 2025',
    title: 'Servo Remodeling & Replacement',
    description:
      'Remodeled mounting interfaces and replaced selected servo motors to strengthen reliability and motion consistency.',
    tags: ['Hardware Upgrade', 'Reliability'],
    images: ['/ojt/IMG_4348.jpeg'],
  },
  {
    id: 13,
    date: 'May 15, 2025',
    title: 'Sequence Finalization & 3D-Print Integration',
    description:
      'Completed action sequencing, servo integration, and 3D-printed part finishing to bring Metanoia’s motion system to a production-ready state.',
    tags: ['System Integration', '3D Printing'],
    images: ['/ojt/att.J4IAMQaKfEsEQnu0xet4_KSgayQ-NnVdDEkR_hna0PE.jpeg'],
  },
];

export default function OjtJourney() {
  const [lightbox, setLightbox] = useState(null);
  const [activeMonth, setActiveMonth] = useState(() =>
    hourLogs.reduce((best, log, index) => (log.hours > hourLogs[best].hours ? index : best), 0)
  );
  const chartRef = useRef(null);
  const chartInView = useInView(chartRef, { once: true, margin: '-60px' });
  const activeLog = hourLogs[activeMonth];

  const openLightbox = (images, index, title) => {
    setLightbox({ images, index, title });
  };

  const closeLightbox = () => setLightbox(null);

  const showPrev = () => {
    setLightbox((current) => {
      if (!current) return current;
      return { ...current, index: (current.index - 1 + current.images.length) % current.images.length };
    });
  };

  const showNext = () => {
    setLightbox((current) => {
      if (!current) return current;
      return { ...current, index: (current.index + 1) % current.images.length };
    });
  };

  useEffect(() => {
    if (!lightbox) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox]);

  const maxHours = Math.max(...hourLogs.map((log) => log.hours));

  return (
    <main className="min-h-screen bg-bg text-ink">
      <PageHeader
        index="03"
        label="On-the-job training"
        title="OJT"
        serif="journey"
        description="Hands-on robotics experience spanning exhibit operations, competition preparation, and the design, assembly, and control of Metanoia — from hardware roots to software craft."
        meta={[
          { label: 'Total logged', value: `${totalHours} hours` },
          { label: 'Duration', value: 'April – May 2025' },
          { label: 'Focus', value: 'Robotics & Metanoia' },
        ]}
      />

      <section className="py-16 sm:py-24 border-b border-line">
        <div className="wrap">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="font-mono text-[11px] text-accent">01</span>
                <span className="h-px w-8 bg-line-strong" />
                <span className="eyebrow">Hours log</span>
              </div>
              <h2 className="display-xl text-[clamp(2.4rem,6vw,4.8rem)] text-ink">
                Monthly{' '}
                <span className="serif-accent normal-case tracking-[-0.03em] text-soft">hours</span>
              </h2>
              <p className="mt-4 text-sm text-soft max-w-md">
                Completed OJT hours across six months, from lab support to competition prep.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-5">
              <p className="eyebrow !text-[10px]">Total completed</p>
              <p className="font-mono text-5xl sm:text-6xl tracking-[-0.04em] text-ink mt-1">
                {totalHours}
                <span className="text-lg text-muted ml-2">hrs</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div ref={chartRef} className="border border-line bg-surface/40 p-5 sm:p-8">
              <div className="h-[260px] sm:h-[320px] flex items-end gap-2 sm:gap-6">
                {hourLogs.map((log, index) => {
                  const percent = Math.round((log.hours / maxHours) * 100);
                  const isActive = index === activeMonth;
                  return (
                    <button
                      key={log.month}
                      type="button"
                      onClick={() => setActiveMonth(index)}
                      aria-pressed={isActive}
                      aria-label={`${log.month}: ${log.hours} hours`}
                      className="group flex-1 flex flex-col items-center justify-end h-full min-w-0 cursor-pointer bg-transparent border-0 p-0"
                    >
                      <span
                        className={`font-mono text-sm sm:text-base mb-2 transition-colors duration-200 ${
                          isActive ? 'text-accent' : 'text-ink group-hover:text-accent'
                        }`}
                      >
                        {log.hours}
                      </span>
                      <div className="w-full flex-1 flex items-end" style={{ minHeight: 0 }}>
                        <motion.div
                          initial={{ height: 0 }}
                          animate={chartInView ? { height: `${percent}%` } : { height: 0 }}
                          transition={{ duration: 0.9, delay: 0.08 * index, ease: [0.16, 1, 0.3, 1] }}
                          className={`w-full border border-b-0 transition-colors duration-200 ${
                            isActive
                              ? 'border-accent bg-accent/35'
                              : 'border-line bg-surface-2 group-hover:border-accent group-hover:bg-accent/15'
                          }`}
                        />
                      </div>
                      <span
                        className={`mt-3 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                          isActive ? 'text-ink' : 'text-muted group-hover:text-ink'
                        }`}
                      >
                        {log.month.slice(0, 3)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
                  <span className="text-accent">{activeLog.month} 2025</span> — {activeLog.hours} hours
                </p>
                <p className="text-sm text-soft">
                  {Math.round((activeLog.hours / totalHours) * 100)}% of total OJT hours
                  {activeLog.hours === maxHours ? ' · peak month' : ''}
                </p>
              </div>

              <ul className="sr-only">
                {hourLogs.map((log) => (
                  <li key={log.month}>
                    {log.month}: {log.hours} hours
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-24 border-b border-line">
        <div className="wrap">
          <Reveal className="mb-12 sm:mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-[11px] text-accent">02</span>
              <span className="h-px w-8 bg-line-strong" />
              <span className="eyebrow">A professional log</span>
            </div>
            <h2 className="display-xl text-[clamp(2.4rem,6vw,4.8rem)] text-ink">
              The{' '}
              <span className="serif-accent normal-case tracking-[-0.03em] text-soft">story</span>
            </h2>
          </Reveal>

          <div className="border-t border-line">
            {journey.map((entry, index) => (
              <Reveal key={entry.id} delay={Math.min(index * 0.02, 0.12)}>
                <article className="group grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 py-8 sm:py-10 border-b border-line transition-colors duration-300 hover:bg-surface/40">
                  <div className="md:col-span-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {entry.date}
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Log {String(entry.id).padStart(2, '0')}
                    </p>
                  </div>

                  <div className="md:col-span-5">
                    <h3 className="display-xl text-xl sm:text-2xl text-ink mb-3">{entry.title}</h3>
                    <p className="text-sm leading-relaxed text-soft mb-4">{entry.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 border border-line font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {entry.images?.length > 0 && (
                    <div
                      className={`md:col-span-4 grid gap-2.5 self-start w-full ${
                        entry.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                      }`}
                    >
                      {entry.images.map((src, imageIndex) => (
                        <button
                          key={`${entry.id}-${src}-${imageIndex}`}
                          type="button"
                          onClick={() => openLightbox(entry.images, imageIndex, entry.title)}
                          className="relative overflow-hidden border border-line bg-surface aspect-[4/3] cursor-zoom-in group/img"
                          aria-label={`View photo ${imageIndex + 1} for ${entry.title}`}
                        >
                          <img
                            src={src}
                            alt={`${entry.title} photo ${imageIndex + 1}`}
                            className="w-full h-full object-cover grayscale transition-all duration-700 group-hover/img:grayscale-0 group-hover/img:scale-[1.04]"
                            loading="lazy"
                          />
                          <span className="absolute inset-0 border border-transparent transition-colors group-hover/img:border-accent/60" />
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <Reveal className="wrap flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="eyebrow mb-4">From hardware roots to software craft</p>
            <h2 className="display-xl text-[clamp(2.4rem,6vw,4.8rem)] text-ink max-w-2xl">
              This OJT built the{' '}
              <span className="serif-accent normal-case tracking-[-0.03em] text-soft">foundation</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-soft">
              Discipline, troubleshooting, and building things that work in the real world.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/Projects" className="btn btn-primary group">
              View projects
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link href="/AboutMe" className="btn btn-outline">
              About me
            </Link>
          </div>
        </Reveal>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 inline-flex items-center justify-center w-11 h-11 border border-line-strong text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
            aria-label="Close photo viewer"
          >
            <X className="w-5 h-5" />
          </button>

          {lightbox.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrev();
                }}
                className="absolute left-3 sm:left-6 z-10 inline-flex items-center justify-center w-11 h-11 border border-line-strong text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                className="absolute right-3 sm:right-6 z-10 inline-flex items-center justify-center w-11 h-11 border border-line-strong text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full flex flex-col items-center gap-5"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={lightbox.images[lightbox.index]}
              alt={lightbox.title}
              className="max-h-[78vh] w-auto max-w-full border border-line-strong object-contain"
            />
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                {lightbox.title}
              </p>
              {lightbox.images.length > 1 && (
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mt-1.5">
                  {lightbox.index + 1} / {lightbox.images.length}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
