'use client';

import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, scaleHover } from '../Components/motion';

const projects = [
  {
    id: 1,
    title: 'Loopwork',
    description: 'A modern, all-in-one collaboration platform designed to streamline daily office operations. Features include project management, scheduling, time tracking, document management, and 14+ integrated tools for enhanced productivity and team collaboration.',
    image: '/loopwork.png',
    tags: ['Next.js', 'React', 'Node.js', 'Tailwind CSS', 'Full-Stack'],
    liveDemo: 'https://inspire-loopwork.com/',
    github: 'https://github.com/Zhatwoo/Project-Management.git',
    caseStudy: '/projects/loopwork-case-study',
  },
  {
    id: 2,
    title: 'TJournal',
    description: 'An advanced trading journal platform that helps traders track performance, identify patterns, and transform their trading strategy through data-driven insights. Features include trade analytics, visual documentation, performance tracking, and multi-market support.',
    image: '/tjournal-hero.png',
    tags: ['Next.js', 'React', 'Analytics', 'Trading', 'Data Visualization'],
    liveDemo: 'https://tjournal-chi.vercel.app/',
    github: '#',
    caseStudy: '/projects/tjournal-case-study',
  },
  {
    id: 3,
    title: 'POSystem',
    description: 'A company login and management system designed for businesses to manage their operations efficiently. Features secure company-based authentication, user management, and streamlined access control for organizational workflows.',
    image: '/posystem-hero.png',
    tags: ['Next.js', 'Authentication', 'Company Management', 'Security', 'Full-Stack'],
    liveDemo: 'https://posystem-seven.vercel.app/',
    github: '#',
    caseStudy: '/projects/posystem-case-study',
  },
  {
    id: 4,
    title: 'Project Management',
    description: 'A comprehensive project management application built with modern web technologies. Features include task management, team collaboration, project tracking, and real-time updates for efficient workflow management.',
    image: '/pm.png',
    tags: ['Next.js', 'React', 'Node.js', 'Project Management', 'Full-Stack'],
    liveDemo: '#',
    github: 'https://github.com/Zhatwoo/Project-Management.git',
    caseStudy: '#',
  },
  {
    id: 5,
    title: 'Smart Budget',
    description: 'A mobile app for personal finance management. Your personal finance assistant for smarter financial decisions. Track expenses, plan budgets, and make smarter financial decisions with intelligent insights. Features include smart budget planning, expense tracking, inflation tracker, analytics, and bill reminders.',
    image: '/smartbudget.png',
    tags: ['Flutter', 'Node.js', 'Next.js', 'Finance', 'Budgeting', 'Analytics'],
    liveDemo: 'https://smartbudget-pi.vercel.app/',
    github: '#',
    caseStudy: '#',
  },
  {
    id: 6,
    title: 'Inspire Estate',
    description: 'A comprehensive real estate platform for discovering premium properties in the Philippines. Features include property search, developer listings, exclusive promotions, featured advertisements, and trusted partnerships with the country\'s most reputable real estate developers.',
    image: '/InspireEstate.jpg',
    tags: ['Next.js', 'React', 'Real Estate', 'Property Management', 'Full-Stack'],
    liveDemo: 'https://www.inspire-estate.com/',
    fallbackDemo: 'https://inspire-real-estate.vercel.app/',
    github: '#',
    caseStudy: '#',
  },
  {
    id: 7,
    title: 'I-Hub',
    description: 'I-Hub (Inspire Hub) is a coworking space platform operating in Metro Manila. Provides flexible workspace solutions for professionals, freelancers, startups, and remote teams. Features include room search and booking, capacity management, location-based services, and workspace inquiry system.',
    image: '/i-HUb.png',
    tags: ['Next.js', 'React', 'Coworking', 'Workspace Management', 'Full-Stack'],
    liveDemo: '#',
    github: '#',
    caseStudy: '#',
  },
  {
    id: 8,
    title: 'Hidamari',
    description: 'A premium Japanese restaurant website for Hidamari in Legaspi Village, Makati. Features bilingual support (EN/JP), menu browsing, lunch and dinner service pages, bento pre-orders, private dining info, photo gallery, and integrated Google Maps access directions.',
    image: '/hidamari.png',
    tags: ['Next.js', 'React', 'Restaurant', 'Bilingual', 'UI/UX'],
    liveDemo: 'https://hidamari-tei.com/',
    github: '#',
    caseStudy: '#',
  },
  {
    id: 9,
    title: 'Inspire Cinema',
    description: 'A cinema event and ticketing platform for special screenings and fan experiences in the Philippines. Features movie listings, interactive seat maps, ticket booking, event schedules, venue info, and account-based ticket management.',
    image: '/inspire-cinema.png',
    tags: ['Next.js', 'React', 'Event Booking', 'Cinema', 'Full-Stack'],
    liveDemo: 'https://inspire-cinema.com/',
    github: '#',
    caseStudy: '#',
  },
  {
    id: 10,
    title: 'JCLB Buy Back Shop',
    description: 'A pawnshop management system for JCLB Buy Back Shop. Enables item buy-back workflows, inventory listings, branch locations, customer reviews, and secure login for staff. Built with a NestJS backend for reliable API services and business logic.',
    image: '/jclb.png',
    tags: ['Next.js', 'React', 'NestJS', 'Pawnshop', 'Full-Stack'],
    liveDemo: 'https://jclb.shop/',
    github: '#',
    caseStudy: '#',
  },
  {
    id: 11,
    title: 'Centric',
    description: 'A Figma-like drag-and-drop website and storefront builder that lets teams design, manage, and publish enterprise storefronts without writing backend code. Features a visual block editor with a layers panel, live canvas preview, and reusable sections (header, hero, feature grid, footer) for rapid page assembly.',
    image: '/centric.png',
    tags: ['Next.js', 'React', 'TSX', 'Express', 'Node.js', 'Website Builder', 'Full-Stack'],
    liveDemo: '#',
    github: '#',
    caseStudy: '#',
  },
  {
    id: 12,
    title: 'QMA',
    description: 'A full-stack Quality Management Application (QMA) for managing quality workflows, user access, and operational processes. Built with a Next.js frontend and a NestJS backend for scalable API services, secure authentication, and maintainable business logic.',
    image: '/qma.png',
    tags: ['Next.js', 'React', 'NestJS', 'Full-Stack', 'Quality Management'],
    liveDemo: 'https://qma-frontend-neon.vercel.app/',
    github: '#',
    caseStudy: '#',
  },
  {
    id: 13,
    title: 'QuickPawn',
    description: 'A full-stack SaaS pawnshop management system. QuickPawn is an all-in-one platform for managing customers, pawn transactions, inventory, loans, payments, and daily operations in one organized system.',
    image: '/quickpawn.jpg',
    tags: ['Next.js', 'React', 'SaaS', 'Pawnshop', 'Full-Stack'],
    liveDemo: 'https://pms-saas-frontend.vercel.app/',
    github: '#',
    caseStudy: '#',
  },
];

function FallbackLink({ primaryUrl, fallbackUrl, className, children }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    return new Promise((resolve) => {
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.position = 'absolute';
      iframe.style.left = '-9999px';

      let resolved = false;
      const timeout = 3000;

      const cleanup = () => {
        if (!resolved) {
          resolved = true;
          if (document.body.contains(iframe)) {
            document.body.removeChild(iframe);
          }
          setIsLoading(false);
        }
      };

      iframe.onload = () => {
        if (!resolved) {
          cleanup();
          window.open(primaryUrl, '_blank', 'noopener,noreferrer');
          resolve();
        }
      };

      iframe.onerror = () => {
        if (!resolved) {
          cleanup();
          window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
          resolve();
        }
      };

      setTimeout(() => {
        if (!resolved) {
          cleanup();
          window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
          resolve();
        }
      }, timeout);

      iframe.src = primaryUrl;
      document.body.appendChild(iframe);
    });
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={className}
    >
      {children}
    </button>
  );
}

export default function Projects() {
  return (
    <main className="bg-[#0a0a0a] text-[#eaeaea] min-h-screen">
      <section className="min-h-[60vh] bg-[#0a0a0a] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] border-4 border-white/10 rounded-full" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-5 py-2 border-2 border-white bg-white text-black font-black text-xs uppercase tracking-widest mb-8"
          >
            My Work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-8"
          >
            Projects & Portfolio
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-lg sm:text-xl text-[#a0a0a0] leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Explore my collection of projects showcasing my expertise in full-stack development,
            modern web technologies, and innovative solutions. Each project demonstrates different
            aspects of my skills and problem-solving approach.
          </motion.p>
        </div>
      </section>

      <section className="py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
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

                  <div className="flex flex-wrap gap-3">
                    {project.liveDemo !== '#' && (
                      project.fallbackDemo ? (
                        <FallbackLink
                          primaryUrl={project.liveDemo}
                          fallbackUrl={project.fallbackDemo}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-black text-sm uppercase tracking-widest border-2 border-black hover:bg-[#b0b0b0] transition-colors duration-300 group/btn disabled:opacity-50"
                        >
                          <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                          Live Demo
                        </FallbackLink>
                      ) : (
                        <Link
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-black text-sm uppercase tracking-widest border-2 border-black hover:bg-[#b0b0b0] transition-colors duration-300 group/btn"
                        >
                          <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                          Live Demo
                        </Link>
                      )
                    )}

                    {project.github !== '#' && (
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-white text-white font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-colors duration-300 group/btn"
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-black text-white border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-6"
          >
            Have a Project in Mind?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-lg text-[#a0a0a0] leading-relaxed max-w-2xl mx-auto mb-10"
          >
            I&apos;m always interested in working on exciting new projects.
            Let&apos;s discuss how we can bring your ideas to life!
          </motion.p>
          <Link
            href="/Contacts"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-black text-sm uppercase tracking-widest border-2 border-black hover:bg-[#b0b0b0] transition-colors duration-300"
          >
            Get In Touch <ExternalLink className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
