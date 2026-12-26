'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ContactForm from '../../Components/ContactForm';
import Reveal from '../../Components/Reveal';

export default function Contact() {
  return (
    <section id="contact" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none [mask-image:linear-gradient(to_top,black,transparent)]" />
      <div className="wrap relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-[11px] text-accent">04</span>
              <span className="h-px w-8 bg-line-strong" />
              <span className="eyebrow">Contact</span>
            </div>

            <h2 className="display-xl text-[clamp(2.8rem,6.5vw,5.4rem)] text-ink mb-7">
              Have an idea?{' '}
              <span className="serif-accent normal-case tracking-[-0.03em] text-soft block">
                Let&apos;s build it.
              </span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-soft max-w-md mb-10">
              Whether it&apos;s a web app, a client site, or something that needs a sensor and a
              dashboard — tell me what you&apos;re working on. I usually reply within a day or two.
            </p>

            <div className="space-y-6 border-t border-line pt-8">
              <div>
                <p className="eyebrow !text-[10px] mb-2">Email</p>
                <a
                  href="mailto:ndelatorre0525@gmail.com"
                  className="link-quiet text-base sm:text-lg break-all"
                >
                  ndelatorre0525@gmail.com
                </a>
              </div>
              <div>
                <p className="eyebrow !text-[10px] mb-2">Based in</p>
                <p className="text-base text-ink">Turo, Bocaue, Bulacan · Philippines</p>
                <p className="text-sm text-muted mt-1">Remote work worldwide</p>
              </div>
              <div>
                <p className="eyebrow !text-[10px] mb-2">Prefer a page?</p>
                <Link href="/Contacts" className="link-quiet text-sm group">
                  Open the full contact page
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
            <div className="border border-line bg-surface p-6 sm:p-8 lg:p-10">
              <div className="flex items-center justify-between gap-4 mb-8">
                <p className="eyebrow">Send a message</p>
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent status-dot" />
                  Accepting projects
                </span>
              </div>
              <ContactForm compact />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
