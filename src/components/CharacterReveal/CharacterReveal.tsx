'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ASSETS } from '@/constants/assets';
import { CHARACTER_DATA } from '@/constants';

export default function CharacterReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageError, setImageError] = useState(false);
  
  // Track scroll position of the section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Transform values for scroll-driven animations
  const scale = useTransform(scrollYProgress, [0, 0.45], [1.2, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.7, 0.95], [0, 1, 1, 0]);
  const yText = useTransform(scrollYProgress, [0.1, 0.45], [80, 0]);
  
  // Radial glow movement linked to scroll
  const glowX = useTransform(scrollYProgress, [0, 1], ['20%', '80%']);

  return (
    <section 
      id="character-reveal"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center bg-[#020204] py-20 overflow-hidden"
    >
      {/* Scroll-driven Glowing Spotlight Sweep */}
      <motion.div 
        style={{ left: glowX }}
        className="absolute top-1/4 -translate-y-1/2 w-[600px] h-[300px] bg-neon-blue/5 blur-[120px] rounded-full pointer-events-none z-0"
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Side: Dramatic Character Image */}
        <motion.div 
          style={{ opacity, scale }}
          className="lg:col-span-6 relative aspect-[3/4] w-full rounded-2xl overflow-hidden glass-panel border border-white/10 group flex items-center justify-center"
        >
          {/* Cybernetic HUD Frame corners */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-neon-blue z-20 pointer-events-none" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-neon-blue z-20 pointer-events-none" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-neon-blue z-20 pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-neon-blue z-20 pointer-events-none" />

          {/* Glowing Scanner Line Animation */}
          <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-neon-blue to-transparent top-0 animate-[bounce_8s_infinite] shadow-[0_0_10px_#00d2ff] z-20 pointer-events-none" />

          {!imageError ? (
            <Image
              src={ASSETS.characterReveal}
              alt="Character Aria Vance reveal"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="absolute inset-0 bg-[#06060c] grid-overlay flex flex-col items-center justify-center p-6 text-center">
              <span className="font-mono text-[10px] text-neon-blue text-glow-blue tracking-[0.2em] uppercase mb-2">CHARACTER_VISUAL_OFFLINE</span>
              <span className="font-mono text-[8px] text-white/30 uppercase">FILE: character-reveal.png</span>
            </div>
          )}
          {/* Inner vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#020204] via-transparent to-transparent opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020204]/30 via-transparent to-[#020204]/30" />
        </motion.div>

        {/* Right Side: Technical Origin Story & Stats */}
        <motion.div 
          style={{ opacity, y: yText }}
          className="lg:col-span-6 flex flex-col justify-center text-left"
        >
          {/* Section Indicator */}
          <span className="font-mono text-xs text-neon-blue tracking-[0.3em] font-bold mb-4 flex items-center gap-2">
            <span className="h-1 w-8 bg-neon-blue" />
            FILE_REV_0092_ARACHNE
          </span>

          <h2 className="font-display font-black text-4xl md:text-5xl tracking-wide text-white mb-2 uppercase">
            {CHARACTER_DATA.codename}
          </h2>
          
          <h3 className="font-mono text-sm text-white/50 tracking-widest mb-6">
            IDENT_NAME: {CHARACTER_DATA.realName}
          </h3>

          <p className="font-body text-sm md:text-base text-white/70 leading-relaxed tracking-wide mb-8 border-l border-neon-blue/30 pl-4 py-1">
            {CHARACTER_DATA.origin}
          </p>

          {/* Stats Bar Component */}
          <div className="space-y-5 font-mono">
            {CHARACTER_DATA.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="flex justify-between text-xs text-white/60 mb-1.5 tracking-wider">
                  <span>{stat.label.toUpperCase()}</span>
                  <span className="text-neon-blue font-bold">{stat.value}%</span>
                </div>
                {/* Bar Background */}
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${stat.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: idx * 0.15 }}
                    className="h-full bg-neon-blue rounded-full drop-shadow-[0_0_4px_#00d2ff]"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
