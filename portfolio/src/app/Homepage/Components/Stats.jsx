'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, scaleHover } from '../../Components/motion';

const stats = [
  { label: 'PROJECTS', value: '13+', desc: 'Websites engineered and deployed globally' },
  { label: 'CLIENT SATISFACTION', value: '98%', desc: 'Built on long-term partnerships' },
  { label: 'EXPERIENCE', value: '1+ YEARS', desc: 'Refining full-stack pipelines' },
  { label: 'AVG RATING', value: '5', desc: 'Trusted by founders and tech teams' },
];

export default function Stats() {
  return (
    <section className="py-24 sm:py-32 border-t border-white/10 bg-black relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-4 gap-12"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              whileHover={scaleHover}
              className="border border-white/10 bg-white/5 p-8 hover:border-white/30 transition-colors group"
            >
              <div className="text-4xl font-black text-white mb-4 group-hover:text-[#b0b0b0] transition-colors">
                {stat.value}
              </div>
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                {stat.label}
              </div>
              <div className="text-xs text-[#a0a0a0] leading-relaxed">{stat.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
