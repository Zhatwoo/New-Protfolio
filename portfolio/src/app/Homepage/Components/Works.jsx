'use client';

import Link from 'next/link';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, scaleHover } from '../../Components/motion';

const projects = [
  {
    id: 1,
    title: 'Loopwork',
    description: 'A modern, all-in-one collaboration platform designed to streamline daily office operations with 14+ integrated tools.',
    image: '/loopwork.png',
    tags: ['Next.js', 'React', 'Node.js', 'Full-Stack'],
    link: 'https://loopwork-seven.vercel.app/',
    github: 'https://github.com/Zhatwoo/Project-Management.git',
  },
  {
    id: 2,
    title: 'TJournal',
    description: 'Advanced trading journal platform that helps traders track performance and transform their strategy through data-driven insights.',
    image: '/tjournal-hero.png',
    tags: ['Next.js', 'React', 'Analytics', 'Trading'],
    link: 'https://tjournal-chi.vercel.app/',
    github: '#',
  },
  {
    id: 3,
    title: 'POSystem',
    description: 'Company login and management system with secure company-based authentication and streamlined access control.',
    image: '/posystem-landing.png',
    tags: ['Next.js', 'Authentication', 'Security', 'Full-Stack'],
    link: 'https://posystem-seven.vercel.app/',
    github: '#',
  },
];

export default function Works() {
  return (
    <section id="works" className="py-24 sm:py-32 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16 sm:mb-20">
          <div>
            <h2 className="text-6xl sm:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-4">
              Curated Digital{' '}
              <span className="text-[#b0b0b0] block">Experiences</span>
            </h2>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest border-l-4 border-white inline-block pl-3">
              Selected works
            </p>
          </div>
          <Link
            href="/Projects"
            className="text-xs font-bold text-white uppercase tracking-widest hover:text-[#b0b0b0] transition-colors"
          >
            Explore All Works <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 sm:gap-16"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              whileHover={scaleHover}
              className="group relative border border-white/10 bg-white/5 rounded-none overflow-hidden transition-colors duration-300 hover:border-white/30"
            >
              <div className="relative h-64 overflow-hidden bg-white/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white text-black font-black text-[10px] uppercase tracking-widest border-b-2 border-black hover:bg-[#b0b0b0] transition-colors"
                  >
                    View
                  </Link>
                  {project.github !== '#' && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white text-black font-black text-[10px] uppercase tracking-widest border-b-2 border-black hover:bg-[#b0b0b0] transition-colors"
                    >
                      Code
                    </Link>
                  )}
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-6 group-hover:text-[#b0b0b0] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#a0a0a0] text-sm leading-relaxed mb-8 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-4 mb-10">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 border border-white/10 text-[#a0a0a0] text-[10px] font-bold uppercase tracking-widest bg-white/5 hover:border-white/30 hover:text-white transition-colors"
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
    </section>
  );
}

