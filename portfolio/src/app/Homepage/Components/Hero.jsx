'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-20 sm:pt-24 pb-12 sm:pb-20 overflow-hidden border-b border-white/10 max-w-7xl mx-auto">
      <div className="relative z-10 w-full flex flex-col">
        <div className="relative flex flex-col md:flex-row justify-center md:justify-between items-center md:items-end w-full gap-12 sm:gap-20 mt-12 sm:mt-0">
          <h1 className="w-full text-left md:w-auto font-bold text-[20vw] md:text-[clamp(4rem,10vw,13rem)] leading-[0.85] tracking-tighter uppercase text-white z-10 -translate-x-[-40%] -translate-y-[70%]">
            Neo
          </h1>
          <div className="relative md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-[40%] w-[75vw] max-w-[320px] aspect-[3/4] md:w-[360px] md:h-[460px] z-20 grayscale hover:grayscale-0 transition-all duration-700 shrink-0">
            <div className="w-full h-full border border-white/20 p-2 bg-[#050505]">
              <div className="relative w-full h-full">
                <Image
                  src="/Gemini_Generated_Image_8mumwp8mumwp8mum.png"
                  alt="Portrait of Neo Dela Torre"
                  fill
                  sizes="(max-width: 768px) 75vw, 360px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <div className="absolute top-4 left-[calc(100%-28px)] whitespace-nowrap font-mono text-[10px] text-white/50 uppercase rotate-90 origin-top-left z-30">
              EST. 2025 / Portfolio
            </div>
          </div>
          <h1 className="w-full text-right md:w-auto font-bold text-[20vw] md:text-[clamp(4rem,10vw,13rem)] leading-[0.85] tracking-tighter uppercase text-white md:ml-auto z-10 translate-x-[5%] translate-y-[30%]">
            Dela Torre
          </h1>
        </div>

        <div className="mt-16 sm:mt-24 flex flex-col md:flex-row justify-between items-start md:items-end w-full gap-6 sm:gap-8">
          <div className="font-mono text-xs uppercase text-white/40 max-w-[200px] whitespace-pre-line">
            CREATIVE DEVELOPER BASED IN THE DIGITAL REALM
          </div>
          <div className="text-sm md:text-base text-white/60 max-w-sm text-left md:text-right leading-relaxed">
            Software Developer and Computer Engineer specializing in React, Next.js, and full-stack delivery
            with experience in Flutter, Firebase, Supabase, and hardware prototyping using Arduino and
            Raspberry Pi.
          </div>
        </div>

        <div className="mt-20 flex flex-col sm:flex-row gap-4">
          <Link
            href="/Projects"
            className="flex-1 inline-flex items-center justify-center gap-2 px-10 py-5 bg-white text-black font-black text-[10px] uppercase tracking-widest border-b-4 border-black hover:bg-[#b0b0b0] transition-colors duration-300"
          >
            View My Work <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/Contacts"
            className="flex-1 inline-flex items-center justify-center gap-2 px-10 py-5 border-2 border-white text-white font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-colors duration-300"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
