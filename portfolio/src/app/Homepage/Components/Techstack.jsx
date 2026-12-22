'use client';

import { useTheme } from '../../Components/ThemeProvider';
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiExpress,
  SiNodedotjs,
  SiSupabase,
  SiFirebase,
  SiPostgresql,
  SiGit,
  SiFigma,
  SiVercel,
  SiAmazon,
  SiAutodesk,
  SiArduino,
  SiRaspberrypi,
  SiFlutter,
  SiDart,
} from 'react-icons/si';
import { FiCpu } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, scaleHover } from '../../Components/motion';

function Esp32Icon({ size = 24, color = 'currentColor', className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="3" width="20" height="18" rx="2" ry="2" />
      <path d="M7 7v10" />
      <path d="M12 7v10" />
      <path d="M17 7v10" />
      <path d="M9 3v2" />
      <path d="M15 3v2" />
      <path d="M9 21v-2" />
      <path d="M15 21v-2" />
    </svg>
  );
}

const techStack = [
  {
    category: 'Frontend',
    technologies: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000', darkColor: '#FFFFFF' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Flutter', icon: SiFlutter, color: '#02569B' },
      { name: 'Dart', icon: SiDart, color: '#0175C2' },
    ],
  },
  {
    category: 'Backend',
    technologies: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#000000', darkColor: '#FFFFFF' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
    ],
  },
  {
    category: 'Tools & Deployment',
    technologies: [
      { name: 'Git', icon: SiGit, color: '#F1502F' },
      { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
      { name: 'Vercel', icon: SiVercel, color: '#000000', darkColor: '#FFFFFF' },
      { name: 'AWS', icon: SiAmazon, color: '#FF9900' },
      { name: 'AutoCAD', icon: SiAutodesk, color: '#0696D7' },
    ],
  },
  {
    category: 'Hardware',
    technologies: [
      { name: 'Arduino', icon: SiArduino, color: '#00979D' },
      { name: 'ESP32', icon: Esp32Icon, color: '#6CC24A' },
      { name: 'Circuits', icon: FiCpu, color: '#4B5563', darkColor: '#9CA3AF' },
      { name: 'Raspberry Pi', icon: SiRaspberrypi, color: '#C51A4A' },
      { name: 'Sensors', icon: FiCpu, color: '#2563EB' },
    ],
  },
];

export default function TechStack() {
  const { resolvedTheme } = useTheme();

  return (
    <section id="techstack" className="py-24 sm:py-32 bg-[#0a0a0a] text-[#eaeaea] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16">
          <div>
            <h2 className="text-5xl sm:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-2">
              Technical Skills
            </h2>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest border-l-4 border-white inline-block pl-3">
              I work with modern technologies
            </p>
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {techStack.map((stack) => (
            <motion.div
              key={stack.category}
              variants={staggerItem}
              whileHover={scaleHover}
              className="relative border border-white/10 bg-white/5 p-8 rounded-none transition-colors duration-300 group hover:border-white/30"
            >
              <div className="absolute top-4 left-4 w-px h-[40px] bg-white/20" />
              <h3 className="text-xl font-black text-white uppercase tracking-widest mb-6 border-b border-white/10 pb-3">
                {stack.category}
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {stack.technologies.map((tech, techIndex) => {
                  const IconComponent = tech.icon;
                  return (
                    <motion.div
                      key={techIndex}
                      whileHover={scaleHover}
                      className="flex flex-col items-center justify-center p-4 border border-white/10 bg-white/5 rounded-none transition-colors hover:border-white/30 hover:bg-white/10"
                    >
                      <IconComponent
                        size={32}
                        color={resolvedTheme === 'dark' && tech.darkColor ? tech.darkColor : tech.color}
                        className="mb-3"
                      />
                      <span className="text-[10px] font-black text-white uppercase tracking-widest leading-tight">
                        {tech.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
