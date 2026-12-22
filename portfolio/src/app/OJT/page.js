'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Wrench, Cpu, CircuitBoard, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, scaleHover } from '../Components/motion';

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

  const openLightbox = (images, index, title) => {
    setLightbox({ images, index, title });
  };

  const closeLightbox = () => setLightbox(null);

  const showPrev = () => {
    setLightbox((current) => {
      if (!current) return current;
      const nextIndex = (current.index - 1 + current.images.length) % current.images.length;
      return { ...current, index: nextIndex };
    });
  };

  const showNext = () => {
    setLightbox((current) => {
      if (!current) return current;
      const nextIndex = (current.index + 1) % current.images.length;
      return { ...current, index: nextIndex };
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

  return (
    <main className="bg-[#0a0a0a] text-[#eaeaea] min-h-screen">
      <section className="min-h-[55vh] bg-[#0a0a0a] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] border-4 border-white/10 rounded-full" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-5 py-2 border-2 border-white bg-white text-black font-black text-xs uppercase tracking-widest mb-8"
          >
            On-the-Job Training
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-8"
          >
            OJT Journey
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-lg sm:text-xl text-[#a0a0a0] leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Hands-on robotics experience spanning exhibit operations, competition preparation,
            and the design, assembly, and control of Metanoia.
          </motion.p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm sm:text-base text-[#a0a0a0]">
            <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-2 rounded-none">
              <Clock className="w-5 h-5" />
              <span>{totalHours} hours logged</span>
            </div>
            <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-2 rounded-none">
              <Wrench className="w-5 h-5" />
              <span>April – May 2025</span>
            </div>
            <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-2 rounded-none">
              <Cpu className="w-5 h-5" />
              <span>Robotics & Metanoia</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <h2 className="text-4xl sm:text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-2">
                Hours Log
              </h2>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                Monthly breakdown of completed OJT hours.
              </p>
            </div>
            <div className="text-left sm:text-right border-l-4 border-white pl-4">
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Total completed</p>
              <p className="text-4xl font-black text-white">{totalHours} hrs</p>
            </div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {hourLogs.map((log) => (
              <motion.div
                key={log.month}
                variants={staggerItem}
                whileHover={scaleHover}
                className="p-6 border border-white/10 bg-white/5 text-center hover:border-white/30 transition-colors group"
              >
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                  {log.month}
                </p>
                <p className="text-3xl font-black text-white">{log.hours}</p>
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1">hours</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5" />
        </div>

        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="mb-16 text-center">
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-4">
              The Story
            </h2>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest border-l-4 border-white inline-block pl-3">
              A professional log
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-[48px] top-0 bottom-0 w-px bg-white/10" />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-14"
            >
              {journey.map((entry) => (
                <motion.div
                  key={entry.id}
                  variants={staggerItem}
                  whileHover={scaleHover}
                  className="relative pl-16"
                >
                  <div className="absolute left-[42px] top-4 w-4 h-4 rounded-full bg-white border-4 border-[#0a0a0a] z-10" />

                  <div className="border border-white/10 bg-white/5 rounded-none p-8 hover:border-white/30 transition-colors group">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-white/10 text-[10px] font-black text-white uppercase tracking-widest bg-white/5">
                        <CircuitBoard className="w-3.5 h-3.5" />
                        {entry.date}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tighter mb-3">
                      {entry.title}
                    </h3>

                    <p className="text-[#a0a0a0] leading-relaxed mb-5">
                      {entry.description}
                    </p>

                    {entry.images?.length > 0 && (
                      <div
                        className={`mb-5 grid gap-3 ${
                          entry.images.length === 1
                            ? 'grid-cols-1'
                            : entry.images.length === 3
                              ? 'grid-cols-1 sm:grid-cols-3'
                              : 'grid-cols-1 sm:grid-cols-2'
                        }`}
                      >
                        {entry.images.map((src, imageIndex) => (
                          <button
                            key={`${entry.id}-${src}`}
                            type="button"
                            onClick={() => openLightbox(entry.images, imageIndex, entry.title)}
                            className="relative overflow-hidden border border-white/10 bg-white/5 aspect-square cursor-zoom-in group hover:border-white/30 transition-colors"
                            aria-label={`View ${entry.title} photo`}
                          >
                            <img
                              src={src}
                              alt={`${entry.title} photo`}
                              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 border border-white/10 text-[10px] font-black text-white uppercase tracking-widest bg-white/5 hover:border-white/30 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-black text-white border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-6">
            From Hardware Roots to Software Craft
          </h2>
          <p className="text-lg text-[#a0a0a0] leading-relaxed max-w-2xl mx-auto mb-10">
            This OJT built the foundation I still use today — discipline, troubleshooting,
            and building things that work in the real world.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/Projects"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-black text-sm uppercase tracking-widest border-2 border-black hover:bg-[#b0b0b0] transition-colors duration-300"
            >
              View Projects <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/AboutMe"
              className="inline-flex items-center gap-2 px-10 py-5 border-2 border-white text-white font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-colors duration-300"
            >
              About Me
            </Link>
          </div>
        </div>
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
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-none border-2 border-white text-white hover:bg-white transition-colors"
            aria-label="Close photo viewer"
          >
            <X className="w-6 h-6" />
          </button>

          {lightbox.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrev();
                }}
                className="absolute left-3 sm:left-6 p-2 rounded-none border-2 border-white text-white hover:bg-white transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                className="absolute right-3 sm:right-6 p-2 rounded-none border-2 border-white text-white hover:bg-white transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </>
          )}

          <div
            className="max-w-6xl w-full flex flex-col items-center gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={lightbox.images[lightbox.index]}
              alt={lightbox.title}
              className="max-h-[80vh] w-auto max-w-full border-2 border-white object-contain"
            />
            <div className="text-center text-white/90">
              <p className="font-black text-white uppercase tracking-widest">{lightbox.title}</p>
              {lightbox.images.length > 1 && (
                <p className="text-xs font-bold text-white/50 uppercase tracking-widest mt-1">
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
