'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const easeOut = [0.16, 1, 0.3, 1];

export default function Hero() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden border-b border-line"
    >
      <div className="absolute inset-0 bg-grid pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      <div
        className="absolute inset-0 pointer-events-none opacity-80"
        style={{
          background:
            'radial-gradient(520px circle at var(--mx, 68%) var(--my, 22%), rgba(255,91,46,0.13), transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="wrap relative z-10 flex min-h-[calc(100svh-78px)] flex-col justify-center py-12 sm:py-16">
        <h1 className="sr-only">Neo Dela Torre — Software Developer and Computer Engineer</h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: easeOut }}
          className="relative flex flex-col md:flex-row justify-center md:justify-between items-center md:items-end w-full gap-10 sm:gap-16"
          aria-hidden="true"
        >
          <span className="w-full md:w-auto text-left display-xl text-[20vw] md:text-[clamp(4rem,10vw,12.5rem)] leading-[0.85] text-ink z-10 md:translate-x-[38%] md:-translate-y-[70%]">
            Neo
          </span>

          <div className="relative md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-[40%] w-[70vw] max-w-[280px] md:w-[clamp(250px,24vw,340px)] md:max-w-none aspect-[4/5] z-20 shrink-0">
            <span className="absolute -top-2 -left-2 w-4 h-4 md:w-5 md:h-5 border-t border-l border-accent" aria-hidden="true" />
            <span className="absolute -bottom-2 -right-2 w-4 h-4 md:w-5 md:h-5 border-b border-r border-accent" aria-hidden="true" />

            <div className="relative w-full h-full border border-line-strong bg-surface p-2">
              <div className="relative w-full h-full overflow-hidden group">
                <Image
                  src="/Gemini_Generated_Image_8mumwp8mumwp8mum.png"
                  alt="Portrait of Neo Dela Torre"
                  fill
                  sizes="(max-width: 768px) 280px, 340px"
                  className="object-cover object-[50%_35%] grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/55 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            <div className="hidden md:block absolute top-1 left-[calc(100%+8px)] z-30 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.14em] text-muted rotate-90 origin-top-left">
              EST. 2025 / Portfolio
            </div>
          </div>

          <span className="w-full md:w-auto text-right display-xl text-[20vw] md:text-[clamp(4rem,10vw,12.5rem)] leading-[0.85] text-ink md:ml-auto z-10 md:translate-y-[30%]">
            Dela Torre
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: easeOut }}
          className="mt-14 sm:mt-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-5 md:gap-8 relative z-10"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted max-w-[220px] leading-relaxed">
            Creative developer based in the digital realm
          </p>
          <p className="text-sm sm:text-base text-soft max-w-md text-left md:text-right leading-relaxed">
            Software Developer and Computer Engineer specializing in React, Next.js, and full-stack
            delivery — with experience in Flutter, Firebase, Supabase, and hardware prototyping using
            Arduino and Raspberry Pi.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48, ease: easeOut }}
          className="mt-8 md:mt-14 flex flex-col sm:flex-row gap-3"
        >
          <Link href="/Projects" className="btn btn-primary flex-1 group">
            View my work
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link href="/Contacts" className="btn btn-outline flex-1">
            Get in touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
