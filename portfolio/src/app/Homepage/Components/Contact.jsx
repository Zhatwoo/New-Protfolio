'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../Components/motion';

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-white/10 bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start justify-between">
          <div>
            <div className="inline-block px-4 py-1.5 border border-white/20 bg-white/5 mb-8">
              <span className="text-[10px] font-black text-white uppercase tracking-widest">
                get in touch
              </span>
            </div>

            <h2 className="text-5xl sm:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-10">
              Have a{' '}
              <span className="text-[#b0b0b0] block">project in mind?</span>
            </h2>

            <p className="text-lg text-[#a0a0a0] leading-relaxed mb-10 max-w-xl border-l-4 border-white pl-4">
              Let&apos;s discuss your website, application, integrations, or SEO goals.
              I&apos;d love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4 border-l-4 border-white pl-4">
                <div className="w-10 h-10 bg-[#0a0a0a] text-white rounded-none flex items-center justify-center flex-shrink-0 border border-white/10">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-widest">Email</h3>
                  <a
                    href="mailto:ndelatorre0525@gmail.com"
                    className="text-[#a0a0a0] hover:text-white transition-colors"
                  >
                    ndelatorre0525@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-l-4 border-white pl-4">
                <div className="w-10 h-10 bg-[#0a0a0a] text-white rounded-none flex items-center justify-center flex-shrink-0 border border-white/10">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-widest">Phone</h3>
                  <a
                    href="tel:+639916957681"
                    className="text-[#a0a0a0] hover:text-white transition-colors"
                  >
                    09916957681 / 09457738411
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 border-l-4 border-white pl-4">
                <div className="w-10 h-10 bg-[#0a0a0a] text-white rounded-none flex items-center justify-center flex-shrink-0 border border-white/10">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-widest">Location</h3>
                  <p className="text-[#a0a0a0]">
                    Turo, Bocaue, Bulacan<br />
                    Available for remote work worldwide
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 border border-white/10 bg-white/5 p-12 sm:p-16">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="w-full px-4 py-3 border-2 border-white/10 bg-transparent rounded-none text-white focus:border-white transition-colors outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="w-full px-4 py-3 border-2 border-white/10 bg-transparent rounded-none text-white focus:border-white transition-colors outline-none"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                  Budget & Details
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-white/10 bg-transparent rounded-none text-white focus:border-white transition-colors outline-none resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-black text-[10px] uppercase tracking-widest border-b-4 border-black hover:bg-[#b0b0b0] transition-colors duration-300"
              >
                Submit Request <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
