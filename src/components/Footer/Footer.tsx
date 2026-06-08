'use client';

import { useState, useEffect } from 'react';
import { useLenis } from '@/hooks/useLenis';
import { ChevronUp } from 'lucide-react';

export default function Footer() {
  const lenis = useLenis();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const totalScroll = scrollHeight - clientHeight;
      if (totalScroll > 0) {
        setScrollProgress(scrollTop / totalScroll);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#020204] border-t border-white/5 py-12 select-none z-30">
      <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand Logo and Copyright */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left font-mono">
          <span className="text-sm tracking-[0.3em] text-white font-black uppercase mb-1">
            ARACHNE <span className="text-neon-red font-light">// UNIVERSE</span>
          </span>
          <span className="text-[10px] text-white/30 tracking-wider">
            &copy; {currentYear} ARCANE SYSTEMS INC. ALL TIMELINES SECURED.
          </span>
        </div>

        {/* Center: Technical Links */}
        <div className="flex gap-8 font-mono text-[10px] text-white/40 tracking-widest uppercase">
          <a href="#character-reveal" className="hover:text-neon-blue transition-colors duration-300">
            PROFILE
          </a>
          <a href="#suit-showcase" className="hover:text-neon-red transition-colors duration-300">
            SUITS
          </a>
          <a href="#villains" className="hover:text-neon-orange transition-colors duration-300">
            THREATS
          </a>
          <a href="#multiverse" className="hover:text-neon-purple transition-colors duration-300">
            NEXUS
          </a>
        </div>

        {/* Right Side: Scroll to Top Progress Circle */}
        <div className="relative flex items-center justify-center">
          <button
            onClick={scrollToTop}
            className="group relative flex items-center justify-center h-12 w-12 rounded-full border border-white/5 bg-white/[0.01] hover:bg-neon-red/10 hover:border-neon-red/30 transition-all duration-300 cursor-pointer"
            aria-label="Scroll to top"
          >
            {/* Scroll Progress SVG circle */}
            <svg className="absolute h-12 w-12 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="transparent"
                strokeWidth="2"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="#ff003c"
                strokeWidth="2"
                fill="transparent"
                strokeDasharray="289"
                strokeDashoffset={289 - (289 * scrollProgress)}
                strokeLinecap="round"
                className="transition-all duration-75"
              />
            </svg>
            <ChevronUp size={16} className="text-white/50 group-hover:text-neon-red group-hover:-translate-y-0.5 transition-all duration-300" />
          </button>
        </div>

      </div>
    </footer>
  );
}
