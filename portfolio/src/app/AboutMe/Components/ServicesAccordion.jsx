'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

const services = [
  {
    title: 'Frontend Web Development',
    items: [
      'Business websites',
      'Portfolio websites',
      'Landing pages',
      'Responsive web applications',
      'Dashboard UI',
      'Website redesign and optimization',
    ],
    tags: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS'],
  },
  {
    title: 'Full-Stack Web Development',
    items: [
      'CRUD applications',
      'Admin management systems',
      'Authentication and user accounts',
      'Database integration',
      'Inventory management systems',
      'Basic SaaS applications',
    ],
    tags: ['Next.js', 'Node.js', 'Express.js', 'Supabase', 'Firebase', 'PostgreSQL'],
  },
  {
    title: 'Mobile App Development',
    items: [
      'Business mobile applications',
      'Inventory tracking apps',
      'Data collection applications',
      'Login and registration systems',
      'Database-connected mobile apps',
    ],
    tags: ['Flutter', 'Dart', 'Firebase'],
  },
  {
    title: 'IoT & Embedded Systems',
    items: [
      'Sensor monitoring systems',
      'ESP32-based projects',
      'Arduino automation',
      'Raspberry Pi integration',
      'Hardware-to-web dashboard integration',
    ],
    tags: ['Arduino', 'ESP32', 'Raspberry Pi', 'Circuits'],
  },
  {
    title: 'UI Implementation & Maintenance',
    items: [
      'Figma to React / Next.js conversion',
      'Existing website improvements',
      'Component development',
      'Bug fixing',
      'Deployment and hosting',
    ],
    tags: ['Figma', 'React', 'Next.js', 'Tailwind CSS', 'Git', 'Vercel'],
  },
];

export default function ServicesAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="border-t border-line">
      {services.map((service, index) => {
        const isOpen = open === index;
        return (
          <div key={service.title} className="border-b border-line">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                aria-controls={`service-panel-${index}`}
                id={`service-button-${index}`}
                className="group w-full flex items-center gap-4 sm:gap-8 py-6 sm:py-7 text-left cursor-pointer"
              >
                <span
                  className={`font-mono text-[11px] w-7 shrink-0 transition-colors ${
                    isOpen ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={`flex-1 display-xl text-[clamp(1.4rem,3.4vw,2.5rem)] transition-colors duration-300 ${
                    isOpen ? 'text-ink' : 'text-soft group-hover:text-ink'
                  }`}
                >
                  {service.title}
                </span>
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 shrink-0 border transition-colors ${
                    isOpen
                      ? 'border-accent bg-accent text-accent-ink'
                      : 'border-line text-muted group-hover:border-line-strong group-hover:text-ink'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`service-panel-${index}`}
                  role="region"
                  aria-labelledby={`service-button-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pl-11 sm:pl-[60px] pb-8 grid grid-cols-1 md:grid-cols-12 gap-6">
                    <ul className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-soft">
                          <span className="mt-[7px] w-1 h-1 bg-accent shrink-0" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="md:col-span-5 flex flex-wrap gap-2 content-start">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 border border-line font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
