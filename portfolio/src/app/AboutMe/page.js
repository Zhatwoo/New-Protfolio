'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiAmazon,
  SiDocker,
  SiGit,
  SiFigma,
} from 'react-icons/si';
import TechStack from '../Homepage/Components/Techstack';
import MyJourney from './Components/MyJourney';
import Education from './Components/Education';
import Experience from './Components/Experience';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, scaleHover } from '../Components/motion';

export default function AboutMe() {
  const skills = {
    frontend: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    ],
    backend: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'MongoDB', icon: SiMongodb, color: '#13AA52' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
    ],
    devops: [
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'AWS', icon: SiAmazon, color: '#FF9900' },
    ],
    tools: [
      { name: 'Git', icon: SiGit, color: '#F1502F' },
      { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
    ],
  };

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

  return (
    <main className="bg-[#0a0a0a] text-[#eaeaea] min-h-screen">
      <section className="min-h-[70vh] bg-[#0a0a0a] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] border-4 border-white/10 rounded-full" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-block px-5 py-2 border-2 border-white bg-white text-black font-black text-xs uppercase tracking-widest mb-8"
              >
                About Me
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-6xl sm:text-8xl font-black text-white leading-[0.85] tracking-tighter uppercase mb-8"
              >
                Computer Engineer{' '}
                <span className="text-[#b0b0b0] block">and</span>{' '}
                <span className="text-[#b0b0b0] block">Software Developer</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-lg sm:text-xl text-[#a0a0a0] leading-relaxed max-w-2xl mb-10 border-l-4 border-white pl-4"
              >
                Results-driven Computer Engineering graduate specializing in software and front-end development.
                Proficient in JavaScript, React, Next.js, and Tailwind CSS, with backend experience in Node.js,
                Firebase, Supabase, and PostgreSQL. Experienced in cross-platform mobile development using Flutter
                and hardware prototyping with Arduino and Raspberry Pi — focused on clean UI/UX, maintainable code,
                and efficient full-stack solutions.
              </motion.p>

              <Link
                href="/Contacts"
                className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-black text-sm uppercase tracking-widest border-2 border-black hover:bg-[#b0b0b0] transition-colors duration-300"
              >
                Let&apos;s Connect <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="md:col-span-5 flex justify-center hidden md:block">
              <div className="relative w-[320px] h-[480px] sm:w-[400px] sm:h-[600px]">
                <div className="absolute -top-6 -right-6 w-24 h-24 border-4 border-[#b0b0b0] rounded-full" />
                <img
                  src="Gemini_Generated_Image_8mumwp8mumwp8mum.png"
                  alt="Profile"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 border-2 border-white/10 translate-y-[20%]"
                  style={{ objectPosition: '50% 60%' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <MyJourney />

      <div className="relative mt-24 sm:mt-32">
        <TechStack />
      </div>

      <section className="py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="mb-16">
            <h3 className="text-4xl sm:text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-4">
              Services to Offer
            </h3>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest border-l-4 border-white inline-block pl-3">
              What I do
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-16 w-full max-w-7xl mx-auto"
          >
            <motion.div variants={staggerItem} whileHover={scaleHover} className="relative overflow-hidden border border-white/10 bg-white/5 p-8 rounded-none hover:border-white/30 transition-colors">
              <div className="relative z-10 text-center">
                <span className="text-[12px] font-mono text-white/40 uppercase tracking-widest mb-4 block border-b border-white/10 pb-2 inline-block w-full">
                  01 /
                </span>
                <h4 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">
                  Frontend Web Development
                </h4>
                <ul className="space-y-3 text-[#a0a0a0] text-sm leading-relaxed mb-6">
                  <li>• Business websites</li>
                  <li>• Portfolio websites</li>
                  <li>• Landing pages</li>
                  <li>• Responsive web applications</li>
                  <li>• Dashboard UI</li>
                  <li>• Website redesign and optimization</li>
                </ul>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">React</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Next.js</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">JavaScript</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Tailwind CSS</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} whileHover={scaleHover} className="relative overflow-hidden border border-white/10 bg-white/5 p-8 rounded-none hover:border-white/30 transition-colors">
              <div className="relative z-10 text-center">
                <span className="text-[12px] font-mono text-white/40 uppercase tracking-widest mb-4 block border-b border-white/10 pb-2 inline-block w-full">
                  02 /
                </span>
                <h4 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">
                  Full-Stack Web Development
                </h4>
                <ul className="space-y-3 text-[#a0a0a0] text-sm leading-relaxed mb-6">
                  <li>• CRUD applications</li>
                  <li>• Admin management systems</li>
                  <li>• Authentication and user accounts</li>
                  <li>• Database integration</li>
                  <li>• Inventory management systems</li>
                  <li>• Basic SaaS applications</li>
                </ul>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Next.js</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Node.js</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Express.js</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Supabase</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Firebase</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">PostgreSQL</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} whileHover={scaleHover} className="relative overflow-hidden border border-white/10 bg-white/5 p-8 rounded-none hover:border-white/30 transition-colors">
              <div className="relative z-10 text-center">
                <span className="text-[12px] font-mono text-white/40 uppercase tracking-widest mb-4 block border-b border-white/10 pb-2 inline-block w-full">
                  03 /
                </span>
                <h4 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">
                  Mobile App Development
                </h4>
                <ul className="space-y-3 text-[#a0a0a0] text-sm leading-relaxed mb-6">
                  <li>• Business mobile applications</li>
                  <li>• Inventory tracking apps</li>
                  <li>• Data collection applications</li>
                  <li>• Login and registration systems</li>
                  <li>• Database-connected mobile apps</li>
                </ul>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Flutter</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Dart</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Firebase</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} whileHover={scaleHover} className="relative overflow-hidden mt-8 border border-white/10 bg-white/5 p-8 rounded-none hover:border-white/30 transition-colors">
              <div className="relative z-10 text-center">
                <span className="text-[12px] font-mono text-white/40 uppercase tracking-widest mb-4 block border-b border-white/10 pb-2 inline-block w-full">
                  04 /
                </span>
                <h4 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">
                  IoT and Embedded Systems Development
                </h4>
                <ul className="space-y-3 text-[#a0a0a0] text-sm leading-relaxed mb-6">
                  <li>• Sensor monitoring systems</li>
                  <li>• ESP32-based projects</li>
                  <li>• Arduino automation</li>
                  <li>• Raspberry Pi integration</li>
                  <li>• Hardware-to-web dashboard integration</li>
                </ul>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Arduino</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">ESP32</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Raspberry Pi</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Circuits</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} whileHover={scaleHover} className="relative overflow-hidden mt-8 border border-white/10 bg-white/5 p-8 rounded-none hover:border-white/30 transition-colors">
              <div className="relative z-10 text-center">
                <span className="text-[12px] font-mono text-white/40 uppercase tracking-widest mb-4 block border-b border-white/10 pb-2 inline-block w-full">
                  05 /
                </span>
                <h4 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">
                  UI Implementation and Website Maintenance
                </h4>
                <ul className="space-y-3 text-[#a0a0a0] text-sm leading-relaxed mb-6">
                  <li>• Figma to React/Next.js conversion</li>
                  <li>• Existing website improvements</li>
                  <li>• Component development</li>
                  <li>• Bug fixing</li>
                  <li>• Deployment and hosting</li>
                </ul>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Figma</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">React</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Next.js</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Tailwind CSS</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Git</span>
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 text-[#a0a0a0]">Vercel</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="mb-16">
            <h3 className="text-4xl sm:text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-4">
              Soft Skills
            </h3>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest border-l-4 border-white inline-block pl-3">
              Beyond code
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {softSkills.map((skill, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                whileHover={scaleHover}
                className="p-8 border border-white/10 bg-white/5 rounded-none hover:border-white/30 transition-colors"
              >
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-10 h-10 bg-white text-black font-black text-xl flex items-center justify-center">
                    {index + 1}
                  </div>
                  <h4 className="text-xl font-black text-white uppercase tracking-tighter">{skill}</h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Experience />
      <Education />

      <section className="py-24 sm:py-32 bg-black text-white border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-5 py-2 border-2 border-white bg-white text-black font-black text-xs uppercase tracking-widest mb-8"
          >
            Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl sm:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-8"
          >
            Ready to Work Together?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-lg text-[#a0a0a0] leading-relaxed max-w-2xl mx-auto mb-10"
          >
            I&apos;m always interested in hearing about new projects and opportunities.
            Feel free to get in touch with me!
          </motion.p>
          <Link
            href="/Contacts"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-black text-sm uppercase tracking-widest border-2 border-black hover:bg-[#b0b0b0] transition-colors duration-300"
          >
            Get In Touch <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
