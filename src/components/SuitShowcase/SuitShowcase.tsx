'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SUITS_DATA } from '@/constants';

const getSuitFilename = (id: number) => {
  if (id === 1) return 'suit-1-stealth-venom.jpg';
  if (id === 2) return 'suit-2-quantum-chrono.jpg';
  if (id === 3) return 'suit-3-nanotech-crimson.jpg';
  if (id === 4) return 'suit-4-phantom-stealth-v2.jpg';
  return 'suit-5-advanced-hero.jpg';
};

// Individual Suit card image wrapper to handle error states per suit card
function SuitCardImage({ src, alt, color, glowClass, id }: { src: string; alt: string; color: string; glowClass: string; id: number }) {
  const [error, setError] = useState(false);

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`w-full h-full relative rounded-2xl overflow-hidden glass-panel-neon border ${glowClass} flex items-center justify-center`}
    >
      {/* Decorative suit ID HUD tag */}
      <div className="absolute top-4 left-4 z-20 font-mono text-[10px] bg-black/75 px-3 py-1 border border-white/10 text-white/60">
        SUIT_MODEL // 00{id}
      </div>

      {!error ? (
        <Image
          src={src}
          alt={alt}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
          onError={() => setError(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-[#06060c] grid-overlay flex flex-col items-center justify-center p-6 text-center">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase mb-2 font-bold" style={{ color }}>
            ARMOR_VISUAL_OFFLINE
          </span>
          <span className="font-mono text-[8px] text-white/30 uppercase">FILE: {getSuitFilename(id)}</span>
        </div>
      )}
      {/* Subtle shadows & dark sweep gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
    </motion.div>
  );
}

export default function SuitShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const scrollContainer = scrollContainerRef.current;
    if (!section || !scrollContainer) return;

    const scrollWidth = scrollContainer.scrollWidth - window.innerWidth;

    const ctx = gsap.context(() => {
      gsap.to(scrollContainer, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1.2,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Map suit colors to border-glow styles
  const getGlowStyle = (color: string) => {
    switch (color) {
      case '#ff003c': return 'neon-glow-red border-neon-red/30';
      case '#00d2ff': return 'neon-glow-blue border-neon-blue/30';
      case '#ff5e00': return 'neon-glow-orange border-neon-orange/30';
      case '#00ff66': return 'neon-glow-green border-neon-green/30';
      case '#9333ea': return 'neon-glow-purple border-neon-purple/30';
      default: return 'neon-glow-blue border-neon-blue/30';
    }
  };

  const getTextColorStyle = (color: string) => {
    switch (color) {
      case '#ff003c': return 'text-neon-red text-glow-red';
      case '#00d2ff': return 'text-neon-blue text-glow-blue';
      case '#ff5e00': return 'text-neon-orange text-glow-orange';
      case '#00ff66': return 'text-neon-green text-glow-green';
      case '#9333ea': return 'text-neon-purple text-glow-purple';
      default: return 'text-neon-blue text-glow-blue';
    }
  };

  return (
    <div ref={sectionRef} className="relative overflow-hidden bg-[#020204]">
      {/* Dynamic Title overlay pinned above horizontal slider */}
      <div className="absolute top-12 left-10 md:left-20 z-20 pointer-events-none">
        <span className="font-mono text-xs text-white/40 tracking-[0.4em] block mb-2">PROJECT: ENHANCEMENTS</span>
        <h2 className="font-display font-black text-4xl md:text-5xl tracking-wide text-white uppercase">
          ARMOR SYSTEM <span className="text-neon-red">SHOWCASE</span>
        </h2>
      </div>

      {/* Horizontal Scroll Track */}
      <div 
        ref={scrollContainerRef} 
        className="flex h-screen items-center"
        style={{ width: `${SUITS_DATA.length * 100}vw` }}
      >
        {SUITS_DATA.map((suit) => (
          <div 
            key={suit.id} 
            className="w-screen h-screen flex-shrink-0 flex items-center justify-center pt-24 pb-12 px-6 md:px-20 relative grid-overlay"
          >
            {/* Soft backdrop ambient glow representing current suit color */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] blur-[150px] rounded-full opacity-[0.04] pointer-events-none z-0"
              style={{ backgroundColor: suit.color }}
            />

            <div className="container mx-auto max-w-6xl h-full flex flex-col md:grid md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
              
              {/* Left Column: Suit Card with custom error fallback wrapper */}
              <div className="w-full h-[35vh] md:h-[65vh] md:col-span-6 relative flex items-center justify-center">
                <SuitCardImage 
                  src={suit.image}
                  alt={`${suit.name} Suit`}
                  color={suit.color}
                  glowClass={getGlowStyle(suit.color)}
                  id={suit.id}
                />
              </div>

              {/* Right Column: Suit Specs details */}
              <div className="w-full md:col-span-6 flex flex-col justify-center text-left">
                <span className="font-mono text-xs text-white/50 tracking-[0.25em] mb-2">
                  {suit.tag}
                </span>

                <h3 className={`font-display font-black text-3xl md:text-5xl uppercase mb-4 tracking-wide ${getTextColorStyle(suit.color)}`}>
                  {suit.name}
                </h3>

                <p className="font-body text-sm md:text-base text-white/70 leading-relaxed mb-8 border-l border-white/10 pl-4">
                  {suit.description}
                </p>

                {/* Tech spec gauges */}
                <div className="grid grid-cols-2 gap-4 md:gap-6 font-mono text-xs">
                  {Object.entries(suit.stats).map(([label, value]) => (
                    <div key={label} className="p-3 border border-white/5 rounded-lg bg-white/[0.02]">
                      <div className="text-white/40 uppercase tracking-wider mb-1 text-[10px]">
                        {label} INDEX
                      </div>
                      <div className="text-base font-bold text-white tracking-widest flex items-baseline gap-1">
                        <span>{value}</span>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: suit.color }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-4 text-[10px] font-mono text-white/30 border-t border-white/5 pt-4">
                  <span>CRYPTO_LOCK: COMPLETED</span>
                  <span>SYNC_STATUS: ACTIVE</span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
