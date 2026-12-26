'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';

const navLinks = [
  { name: 'Work', href: '/Projects', index: '01' },
  { name: 'About', href: '/AboutMe', index: '02' },
  { name: 'OJT', href: '/OJT', index: '03' },
  { name: 'Resume', href: '/Resume', index: '04' },
  { name: 'Contact', href: '/Contacts', index: '05' },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  const openPalette = () => {
    setIsOpen(false);
    window.dispatchEvent(new Event('open-command-palette'));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
      <div className="wrap h-[78px] flex items-center justify-between gap-6">
        <Link
          href="/"
          className="group flex items-center gap-3 text-ink"
          aria-label="Neo Dela Torre — home"
        >
          <span className="w-2 h-2 bg-accent transition-transform duration-300 group-hover:rotate-45" />
          <span className="text-[15px] font-semibold tracking-[-0.02em]">
            Neo Dela Torre
          </span>
          <span className="hidden lg:inline eyebrow !text-[10px] pt-0.5">/ Dev</span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 lg:gap-9" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              data-active={isActive(link.href)}
              aria-current={isActive(link.href) ? 'page' : undefined}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 lg:gap-3">
          <button
            type="button"
            onClick={openPalette}
            className="inline-flex items-center gap-2 border border-line px-2.5 lg:px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent cursor-pointer"
            aria-label="Open quick jump search (Command K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Jump</span>
            <kbd className="font-mono text-[10px] text-muted border border-line px-1 py-0.5">⌘K</kbd>
          </button>
          <Link
            href="/Contacts"
            className="group inline-flex items-center gap-2 border border-line-strong px-3 lg:px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <span className="hidden xl:inline">Let&apos;s talk</span>
            <span className="xl:hidden">Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="md:hidden relative z-[70] inline-flex items-center justify-center w-11 h-11 border border-line-strong text-ink transition-colors hover:border-accent"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <motion.div
        style={{ scaleX: progress }}
        className="absolute left-0 bottom-[-1px] h-[2px] w-full origin-left bg-accent"
        aria-hidden="true"
      />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-0 top-0 z-[60] bg-bg flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="h-[78px] shrink-0" />
            <div className="wrap flex-1 flex flex-col justify-between py-8 overflow-y-auto">
              <button
                type="button"
                onClick={openPalette}
                className="mb-6 inline-flex items-center gap-3 border border-line px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
                Quick jump — pages, projects, links
              </button>
              <nav className="flex flex-col" aria-label="Mobile">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-baseline gap-4 py-4 border-b border-line"
                    >
                      <span className="font-mono text-[11px] text-accent">{link.index}</span>
                      <span
                        className={`display-xl text-4xl ${
                          isActive(link.href) ? 'text-ink' : 'text-soft group-hover:text-ink'
                        } transition-colors`}
                      >
                        {link.name}
                      </span>
                      <ArrowUpRight className="w-5 h-5 ml-auto text-muted group-hover:text-accent transition-colors" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.5 }}
                className="pt-8 space-y-2"
              >
                <p className="eyebrow">Get in touch</p>
                <a
                  href="mailto:ndelatorre0525@gmail.com"
                  className="link-quiet text-base break-all"
                >
                  ndelatorre0525@gmail.com
                </a>
                <p className="text-sm text-muted pt-1">Turo, Bocaue, Bulacan · PH</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
