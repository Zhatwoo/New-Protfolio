'use client';

import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import PageHeader from '../Components/PageHeader';
import ContactForm from '../Components/ContactForm';
import Reveal from '../Components/Reveal';

const socials = [
  { label: 'GitHub', href: 'https://github.com/Zhatwoo', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/neo-dela-torre-a98a28396/', icon: Linkedin },
  { label: 'Facebook', href: 'https://www.facebook.com/neo.delatorre.12/', icon: Facebook },
];

const EMAIL = 'ndelatorre0525@gmail.com';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <main className="min-h-screen bg-bg text-ink">
      <PageHeader
        index="05"
        label="Contact"
        title="Let’s"
        serif="talk"
        description="Have a project, a role, or an idea worth testing? Send a note with a little context and I’ll get back to you — usually within a day or two."
        meta={[
          { label: 'Response time', value: '1–2 days' },
          { label: 'Availability', value: 'Open to select work' },
          { label: 'Timezone', value: 'GMT+8 · PHT' },
        ]}
      />

      <section className="py-14 sm:py-20">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <div className="border border-line bg-surface p-6 sm:p-8 lg:p-10">
                <p className="eyebrow mb-8">Send a message</p>
                <ContactForm />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.1}>
              <div className="space-y-0 border-t border-line">
                <div className="py-6 border-b border-line">
                  <p className="eyebrow !text-[10px] mb-3 flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-accent" /> Email
                  </p>
                  <div className="flex items-center gap-3">
                    <a href={`mailto:${EMAIL}`} className="link-quiet text-base break-all">
                      {EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex items-center gap-1.5 border border-line px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted hover:border-accent hover:text-ink transition-colors cursor-pointer"
                      aria-label={copied ? 'Email copied' : 'Copy email address'}
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-accent" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="py-6 border-b border-line">
                  <p className="eyebrow !text-[10px] mb-3 flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-accent" /> Phone
                  </p>
                  <a href="tel:+639916957681" className="link-quiet text-base block">
                    0991 695 7681
                  </a>
                  <a href="tel:+639457738411" className="link-quiet text-base block mt-1.5">
                    0945 773 8411
                  </a>
                </div>

                <div className="py-6 border-b border-line">
                  <p className="eyebrow !text-[10px] mb-3 flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-accent" /> Location
                  </p>
                  <p className="text-base text-ink">Turo, Bocaue, Bulacan</p>
                  <p className="text-sm text-muted mt-1">Available for remote work worldwide</p>
                </div>

                <div className="pt-8">
                  <p className="eyebrow !text-[10px] mb-4">Elsewhere</p>
                  <div className="flex gap-3">
                    {socials.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="inline-flex items-center justify-center w-11 h-11 border border-line text-soft hover:border-accent hover:text-accent transition-colors"
                        >
                          <Icon className="w-4 h-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
