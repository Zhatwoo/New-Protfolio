'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, Facebook, Mail, Search } from 'lucide-react';

const footerLinks = [
  { label: 'Work', href: '/Projects' },
  { label: 'About', href: '/AboutMe' },
  { label: 'OJT Journey', href: '/OJT' },
  { label: 'Resume', href: '/Resume' },
  { label: 'Contact', href: '/Contacts' },
];

export default function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-PH', {
          timeZone: 'Asia/Manila',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="border-t border-line bg-bg">
      <div className="wrap py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 text-ink">
              <span className="w-2 h-2 bg-accent" />
              <span className="text-lg font-semibold tracking-[-0.02em]">Neo Dela Torre</span>
            </Link>
            <p className="mt-4 text-sm text-soft max-w-xs leading-relaxed">
              Full-stack developer &amp; computer engineer building useful software for the web, mobile, and
              the physical world.
            </p>
            <a
              href="mailto:ndelatorre0525@gmail.com"
              className="link-quiet mt-5 text-sm"
            >
              <Mail className="w-4 h-4" />
              ndelatorre0525@gmail.com
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow mb-5">Index</p>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-quiet text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Elsewhere</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://github.com/Zhatwoo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/neo-dela-torre-a98a28396/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/neo.delatorre.12/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet"
                >
                  <Facebook className="w-4 h-4" /> Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="eyebrow !tracking-[0.14em]">
            © {new Date().getFullYear()} Neo Dela Torre · Bulacan, PH
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-accent transition-colors cursor-pointer"
              aria-label="Open quick jump search"
            >
              <Search className="w-3.5 h-3.5" /> Quick jump
              <kbd className="border border-line px-1 py-0.5 text-[10px]">⌘K</kbd>
            </button>
            <p className="eyebrow !tracking-[0.14em] flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent status-dot" />
              Local time {time || '--:--'} PHT
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-ink transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              Top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
