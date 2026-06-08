'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ASSETS } from '@/constants/assets';
import { HERO_DATA } from '@/constants';

// Dynamically import Three.js structure to prevent SSR issues
const WebStructure = dynamic(() => import('./WebStructure'), { ssr: false });

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [bgError, setBgError] = useState(false);

  // Parallax mouse movements
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring settings for ultra-smooth movement
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      const { clientWidth, clientHeight } = document.documentElement;
      // Get values from -0.5 to 0.5
      const x = e.clientX / clientWidth - 0.5;
      const y = e.clientY / clientHeight - 0.5;
      
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Transform values for layering parallax
  const bgTransformX = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });
  const bgTransformY = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });
  const textTransformX = useSpring(useMotionValue(0), { stiffness: 60, damping: 25 });
  const textTransformY = useSpring(useMotionValue(0), { stiffness: 60, damping: 25 });

  useEffect(() => {
    return springX.on('change', (val) => {
      bgTransformX.set(val * -35); // Move background opposite
      textTransformX.set(val * 25); // Move text forward
    });
  }, [springX, bgTransformX, textTransformX]);

  useEffect(() => {
    return springY.on('change', (val) => {
      bgTransformY.set(val * -35);
      textTransformY.set(val * 25);
    });
  }, [springY, bgTransformY, textTransformY]);

  // Handle CTA Click Scroll
  const scrollToNext = () => {
    const nextSection = document.getElementById('character-reveal');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#020204] select-none">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ x: bgTransformX, y: bgTransformY, scale: 1.15 }}
        className="absolute inset-0 w-full h-full"
      >
        {!bgError ? (
          <Image
            src={ASSETS.heroBg}
            alt="Dark futuristic skyline"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
            onError={() => setBgError(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-[#06060c] grid-overlay flex flex-col items-center justify-center border-b border-white/5">
            <span className="font-mono text-[9px] text-neon-red text-glow-red tracking-[0.3em] uppercase">SYSTEM_BACKPLATE_MISSING // DRAWING VECTOR_FALLBACK</span>
          </div>
        )}
        {/* Dark cinematic radial/linear gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020204] via-[#020204]/40 to-[#020204]" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-[#020204]/90" />
      </motion.div>

      {/* Futuristic Grid Overlay */}
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none z-10" />

      {/* R3F Web Energy Canvas */}
      {mounted && <WebStructure />}

      {/* Glowing Energy Core Behind Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-red/5 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Foreground Technical Interface & Content */}
      <motion.div 
        style={{ x: textTransformX, y: textTransformY }}
        className="relative z-20 flex flex-col items-center justify-center text-center px-4 max-w-4xl"
      >
        {/* HUD Tagline */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.6 }}
          className="mb-3 flex items-center gap-3"
        >
          <span className="w-1.5 h-1.5 bg-neon-red animate-ping rounded-full" />
          <span className="font-mono text-xs tracking-[0.4em] text-white/60">
            {HERO_DATA.subtitle}
          </span>
          <span className="w-1.5 h-1.5 bg-neon-red animate-ping rounded-full" />
        </motion.div>

        {/* Title */}
        <div className="overflow-hidden mb-6">
          <motion.h1 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            className="font-display font-black text-7xl md:text-9xl tracking-[0.25em] text-white text-glow-red select-none pl-4"
          >
            {HERO_DATA.title}
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="font-body text-sm md:text-base text-white/70 max-w-xl mb-10 tracking-wider leading-relaxed"
        >
          {HERO_DATA.tagline}
        </motion.p>

        {/* Cinematic Button */}
        <motion.button
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 1.4 }}
          onClick={scrollToNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative px-8 py-3.5 group cursor-pointer text-xs font-mono tracking-[0.3em] font-bold text-white transition-all duration-300"
        >
          {/* Cybernetic clipping background */}
          <div className="absolute inset-0 bg-white/5 border border-white/10 cyber-button-clip group-hover:bg-neon-red/10 group-hover:border-neon-red transition-all duration-500" />
          {/* Neon Corner Glow lines */}
          <div className="absolute inset-0 -m-[1px] border border-transparent group-hover:border-neon-red/50 cyber-button-clip group-hover:neon-glow-red transition-all duration-500 pointer-events-none" />
          
          <span className="relative z-10 flex items-center gap-2">
            {HERO_DATA.ctaText}
            <span className="text-[#00ff66] font-bold text-glow-green group-hover:translate-x-1 transition-transform duration-300">→</span>
          </span>
        </motion.button>
      </motion.div>

      {/* Decorative HUD Elements */}
      <div className="absolute bottom-10 left-10 hidden md:block font-mono text-[10px] text-white/30 z-20">
        <p>SYSTEM: ONLINE</p>
        <p>CORE_TEMP: 34.2 °C</p>
        <p>FPS: 60.00</p>
      </div>

      <div className="absolute bottom-10 right-10 hidden md:block font-mono text-[10px] text-white/30 z-20 text-right">
        <p>RE-CONNECTIVITY: SECURED</p>
        <p>DIMENSIONAL_ANCHOR: SYNCED</p>
      </div>
    </section>
  );
}
