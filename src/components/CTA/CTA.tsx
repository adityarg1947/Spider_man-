'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ASSETS } from '@/constants/assets';
import { Mail, Globe, Send, ShieldAlert } from 'lucide-react';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+{}|:<>?';

export default function CTA() {
  const [btnText, setBtnText] = useState('ENTER THE PROTOCOL');
  const [bgError, setBgError] = useState(false);

  // Text scrambling decode effect on hover
  const handleScramble = () => {
    const originalText = 'ENTER THE PROTOCOL';
    let iteration = 0;
    
    const interval = setInterval(() => {
      setBtnText(
        originalText
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return originalText[index];
            }
            return LETTERS[Math.floor(Math.random() * LETTERS.length)];
          })
          .join('')
      );

      if (iteration >= originalText.length) {
        clearInterval(interval);
      }
      iteration += 1 / 2;
    }, 25);
  };

  const handleReset = () => {
    setBtnText('ENTER THE PROTOCOL');
  };

  return (
    <section className="relative min-h-[90vh] w-full flex items-center justify-center bg-[#020204] overflow-hidden py-24 select-none">
      
      {/* Background Hero Standing Above City Image */}
      <div className="absolute inset-0 w-full h-full opacity-40 z-0">
        {!bgError ? (
          <Image
            src={ASSETS.ctaBg}
            alt="Hero standing on high ledge over city"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
            onError={() => setBgError(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-[#06060c] grid-overlay flex flex-col items-center justify-center">
            <span className="font-mono text-[9px] text-neon-red text-glow-red tracking-[0.2em] uppercase">CTA_BACKPLATE_OFFLINE</span>
          </div>
        )}
        {/* Deep dark gradient blending */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020204] via-[#020204]/70 to-[#020204]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020204] via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10 flex flex-col items-center text-center">
        
        {/* HUD Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-4 border border-neon-red/30 bg-neon-red/5 px-4 py-1 font-mono text-[10px] text-neon-red tracking-[0.3em]"
        >
          <ShieldAlert size={10} className="animate-pulse" />
          <span>TERMINAL LINK: STAGE 9</span>
        </motion.div>

        {/* Cinematic Header */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-black text-5xl md:text-7xl tracking-wide text-white uppercase mb-8 leading-tight"
        >
          WEAVE YOUR <span className="text-neon-red text-glow-red">OWN</span> TIMELINE
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-sm md:text-base text-white/60 max-w-lg mb-12 tracking-wide leading-relaxed"
        >
          Become an agent of the Quantum Web. Sync your device, unlock the prototype suits, and secure the dimensional anchors.
        </motion.p>

        {/* Decoder Scramble Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          onMouseEnter={handleScramble}
          onMouseLeave={handleReset}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="px-10 py-4 font-mono text-xs tracking-[0.25em] font-bold text-white relative group cursor-pointer transition-all duration-300 mb-16"
        >
          {/* Cyber cutout buttons backgrounds */}
          <div className="absolute inset-0 bg-neon-red cyber-button-clip group-hover:bg-neon-red/90 transition-colors duration-300 drop-shadow-[0_0_12px_rgba(255,0,60,0.4)]" />
          
          <span className="relative z-10 flex items-center gap-3">
            {btnText}
            <Send size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
          </span>
        </motion.button>

        {/* Interactive Social/Contact Links */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-8 md:gap-12 border-t border-white/5 pt-8 w-full max-w-xl font-mono text-xs"
        >
          <a href="mailto:nexus@arachne-universe.com" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors duration-300 group">
            <Mail size={14} className="text-neon-red group-hover:scale-110 transition-transform duration-300" />
            <span>NEXUS@ARACHNE.NET</span>
          </a>
          <a href="https://arachne-universe.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors duration-300 group">
            <Globe size={14} className="text-neon-blue group-hover:scale-110 transition-transform duration-300" />
            <span>PORTAL_GATEWAY</span>
          </a>
        </motion.div>

      </div>

      {/* Decorative scanner line */}
      <div className="absolute inset-0 grid-overlay opacity-[0.08] pointer-events-none z-0" />
    </section>
  );
}
