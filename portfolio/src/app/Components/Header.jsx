'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/AboutMe' },
    { name: 'Projects', href: '/Projects' },
    { name: 'OJT Journey', href: '/OJT' },
    { name: 'Contact', href: '/Contacts' },
    { name: 'Resume', href: '/Resume' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-5 flex items-center justify-between">
        <Link
          href="/"
          className="text-3xl font-black text-white tracking-tighter uppercase hover:none transition-none"
        >
          Neo<span className="text-[#b0b0b0]">.</span>Dela<span className="text-[#b0b0b0]">.</span>Torre
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs font-bold text-white/60 uppercase tracking-widest hover:text-white transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            className="p-2 hover:bg-white/10 rounded border border-white/20 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Menu className="w-5 h-5 text-white" />
            )}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0a0a0a]">
          <div className="px-6 py-6 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block text-xs font-bold text-white/60 uppercase tracking-widest hover:text-white transition-colors py-3 border-b border-white/5 last:border-0"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
