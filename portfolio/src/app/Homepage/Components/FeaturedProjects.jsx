'use client';

import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';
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
    featured: true,
  },
  {
    id: 2,
    title: 'TJournal',
    description: 'Advanced trading journal platform that helps traders track performance and transform their strategy through data-driven insights.',
    image: '/tjournal-hero.png',
    tags: ['Next.js', 'React', 'Analytics', 'Trading'],
    link: 'https://tjournal-chi.vercel.app/',
    github: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'POSystem',
    description: 'Company login and management system with secure company-based authentication and streamlined access control.',
    image: '/posystem-thumbnail.jpg',
    tags: ['Next.js', 'Authentication', 'Security', 'Full-Stack'],
    link: 'https://posystem-seven.vercel.app/',
    github: '#',
    featured: true,
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#0a0a0a] text-[#eaeaea] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-4">
            Featured Projects
          </h2>
          <p className="text-[#a0a0a0] text-sm font-bold uppercase tracking-widest border-l-4 border-white inline-block pl-3">
            Showcasing my best work
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              whileHover={scaleHover}
              className="group relative border-2 border-white/10 bg-white/5 rounded-none overflow-hidden transition-all duration-300 hover:border-white/40"
            >
              <div className="relative h-64 overflow-hidden bg-white/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white text-black font-black text-xs uppercase tracking-widest border-b-2 border-black hover:bg-[#b0b0b0] transition-colors"
                  >
                    View
                  </Link>
                  {project.github !== '#' && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white text-black font-black text-xs uppercase tracking-widest border-b-2 border-black hover:bg-[#b0b0b0] transition-colors"
                    >
                      Code
                    </Link>
                  )}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-3 group-hover:text-[#b0b0b0] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#a0a0a0] text-sm leading-relaxed mb-6 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 border border-white/10 text-[#a0a0a0] text-xs font-bold uppercase tracking-widest bg-white/5 hover:border-white/30 hover:text-white transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-20 text-center">
          <Link
            href="/Projects"
            className="inline-flex items-center gap-2 px-10 py-5 border-2 border-white text-white font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-colors duration-300"
          >
            View All Projects <ExternalLink className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
