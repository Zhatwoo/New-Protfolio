'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import TechStack from '../Homepage/Components/Techstack';
import MyJourney from './Components/MyJourney';
import Education from './Components/Education';
import Experience from './Components/Experience';
import ServicesAccordion from './Components/ServicesAccordion';
import Reveal from '../Components/Reveal';

const easeOut = [0.16, 1, 0.3, 1];

const softSkills = [
  'Problem-solving',
  'Team Collaboration',
  'Communication',
  'Project Management',
  'Attention to Detail',
  'Adaptability',
  'Technical Support',
  'Customer Service',
];

const facts = [
  { label: 'Based in', value: 'Bulacan, Philippines' },
  { label: 'Degree', value: 'BSc Computer Engineering' },
  { label: 'Focus', value: 'Full-stack · Mobile · IoT' },
];

export default function AboutMe() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 bg-grid pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />

        <div className="wrap relative z-10 py-14 sm:py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="flex items-center gap-4 mb-10"
          >
            <span className="font-mono text-[11px] text-accent">02</span>
            <span className="h-px w-8 bg-line-strong" />
            <span className="eyebrow">About</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-ink mb-8">
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: easeOut }}
                  className="display-xl block text-[clamp(4rem,11vw,9.5rem)]"
                >
                  Neo
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: easeOut }}
                  className="serif-accent block text-[clamp(3rem,8vw,7rem)] leading-[0.95] text-soft"
                >
                  Dela Torre
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: easeOut }}
                className="max-w-2xl text-base sm:text-lg leading-relaxed text-soft mb-10"
              >
                Results-driven Computer Engineering graduate specializing in software and front-end
                development. Proficient in JavaScript, React, Next.js, and Tailwind CSS, with backend
                experience in Node.js, Firebase, Supabase, and PostgreSQL — plus cross-platform mobile
                development in Flutter and hardware prototyping with Arduino and Raspberry Pi.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.38, ease: easeOut }}
                className="flex flex-col sm:flex-row flex-wrap gap-3"
              >
                <Link href="/Contacts" className="btn btn-primary group">
                  Let&apos;s connect
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link href="/Resume" className="btn btn-outline">
                  View résumé
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: easeOut }}
              className="lg:col-span-5 relative lg:justify-self-end w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px] mx-auto lg:mx-0"
            >
              <span className="absolute -top-2 -left-2 w-5 h-5 border-t border-l border-accent" aria-hidden="true" />
              <span className="absolute -bottom-2 -right-2 w-5 h-5 border-b border-r border-accent" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden border border-line-strong bg-surface group">
                <Image
                  src="/Gemini_Generated_Image_8mumwp8mumwp8mum.png"
                  alt="Portrait of Neo Dela Torre"
                  fill
                  sizes="(max-width: 1024px) 340px, 360px"
                  className="object-cover object-[50%_35%] grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute left-4 bottom-4 right-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/80">
                    Computer Engineer &apos;25
                  </p>
                  <p className="text-sm font-medium text-ink mt-0.5">Neo Dela Torre</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 pt-7 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="eyebrow !text-[10px] mb-1.5">{fact.label}</dt>
                <dd className="text-sm text-ink">{fact.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      <MyJourney />

      <TechStack number="02" />

      <section className="py-20 sm:py-28 border-b border-line">
        <div className="wrap">
          <Reveal className="mb-12 sm:mb-16">
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-[11px] text-accent">03</span>
              <span className="h-px w-8 bg-line-strong" />
              <span className="eyebrow">What I do</span>
            </div>
            <h2 className="display-xl text-[clamp(2.8rem,6vw,5rem)] text-ink">
              Services
            </h2>
            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-soft">
              Five ways I usually help teams and founders — open a row to see what&apos;s included.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <ServicesAccordion />
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28 border-b border-line bg-surface/30">
        <div className="wrap">
          <Reveal className="mb-10">
            <p className="eyebrow mb-4">Beyond code</p>
            <h2 className="display-xl text-[clamp(2.2rem,5vw,4rem)] text-ink">
              Soft{' '}
              <span className="serif-accent normal-case tracking-[-0.03em] text-soft">skills</span>
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <ul className="flex flex-wrap gap-2.5">
              {softSkills.map((skill, index) => (
                <li
                  key={skill}
                  className="inline-flex items-center gap-2.5 border border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-soft transition-colors duration-300 hover:border-accent hover:text-ink"
                >
                  <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Experience />
      <Education />

      <section className="py-20 sm:py-28">
        <Reveal className="wrap flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="eyebrow mb-4">Ready when you are</p>
            <h2 className="display-xl text-[clamp(2.4rem,6vw,4.8rem)] text-ink max-w-2xl">
              Ready to work{' '}
              <span className="serif-accent normal-case tracking-[-0.03em] text-soft">together?</span>
            </h2>
          </div>
          <Link href="/Contacts" className="btn btn-primary group shrink-0">
            Get in touch
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
