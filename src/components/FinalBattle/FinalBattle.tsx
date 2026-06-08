'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ASSETS } from '@/constants/assets';
import { FINAL_BATTLE_DATA } from '@/constants';

export default function FinalBattle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reticleLocked, setReticleLocked] = useState(false);
  const [bgError, setBgError] = useState(false);

  // Mouse tilt parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 25 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      const x = (e.clientX / clientWidth) - 0.5;
      const y = (e.clientY / clientHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [mouseX, mouseY]);

  // Transform layers
  const bgX = useSpring(useMotionValue(0), { stiffness: 50, damping: 25 });
  const bgY = useSpring(useMotionValue(0), { stiffness: 50, damping: 25 });
  const hudX = useSpring(useMotionValue(0), { stiffness: 70, damping: 30 });
  const hudY = useSpring(useMotionValue(0), { stiffness: 70, damping: 30 });

  useEffect(() => {
    return springX.on('change', (v) => {
      bgX.set(v * -20);
      hudX.set(v * 40);
    });
  }, [springX, bgX, hudX]);

  useEffect(() => {
    return springY.on('change', (v) => {
      bgY.set(v * -20);
      hudY.set(v * 40);
    });
  }, [springY, bgY, hudY]);

  // Simulate targeting system lock-on loops
  useEffect(() => {
    const timer = setInterval(() => {
      setReticleLocked((prev) => !prev);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center bg-[#020204] overflow-hidden select-none"
    >
      {/* Background Epic Confrontation Image */}
      <motion.div 
        style={{ x: bgX, y: bgY, scale: 1.1 }}
        className="absolute inset-0 w-full h-full"
      >
        {!bgError ? (
          <Image
            src={ASSETS.finalBattle}
            alt="Arachne confronting Tenebris"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center filter saturate-[0.8] contrast-[1.1]"
            onError={() => setBgError(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-[#06060c] grid-overlay flex flex-col items-center justify-center">
            <span className="font-mono text-[9px] text-neon-red text-glow-red tracking-[0.2em] uppercase">BATTLE_BACKPLATE_OFFLINE</span>
          </div>
        )}
        {/* Dark vignettes and overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020204] via-transparent to-[#020204]" />
        <div className="absolute inset-0 bg-[#020204]/40" />
      </motion.div>

      {/* Grid Scanner Overlay */}
      <div className="absolute inset-0 grid-overlay opacity-25 pointer-events-none z-10" />

      {/* Animated Tactical HUD overlays (Target locks) */}
      <motion.div 
        style={{ x: hudX, y: hudY }}
        className="absolute inset-0 w-full h-full pointer-events-none z-20 flex items-center justify-center"
      >
        {/* Central Targeting Reticle */}
        <div className="relative w-80 h-80 flex items-center justify-center">
          
          {/* Outer Rotating HUD Circle */}
          <div className="absolute inset-0 border border-dashed border-neon-red/30 rounded-full animate-[spin_20s_linear_infinite]" />
          
          {/* Inner brackets */}
          <div className="absolute w-64 h-64 border-l border-r border-t-0 border-b-0 border-neon-blue/40 rounded-full animate-[spin_8s_linear_infinite_reverse]" />
          
          {/* Focus target points */}
          <div className="absolute w-6 h-6 border-t border-l border-neon-red -top-2 -left-2" />
          <div className="absolute w-6 h-6 border-t border-r border-neon-red -top-2 -right-2" />
          <div className="absolute w-6 h-6 border-b border-l border-neon-red -bottom-2 -left-2" />
          <div className="absolute w-6 h-6 border-b border-r border-neon-red -bottom-2 -right-2" />

          {/* Locked Status indicator */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <span className={`text-[9px] font-mono tracking-[0.25em] px-2 py-0.5 border transition-all duration-500 ${
              reticleLocked 
                ? 'bg-neon-red/25 border-neon-red text-white text-glow-red animate-pulse' 
                : 'bg-black/60 border-white/20 text-white/40'
            }`}>
              {reticleLocked ? 'TARGET_LOCKED' : 'ACQUIRING_LOCK'}
            </span>
            <span className="text-[7px] font-mono text-white/30 mt-1">COORD_SYS: F_892.1</span>
          </div>

        </div>

        {/* Ambient Warning flashing banners */}
        {reticleLocked && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 font-mono text-[9px] text-neon-red tracking-[0.3em] uppercase animate-pulse">
            WARNING: TIMELINE INTERFERENCE DETECTED // OVERDRIVE READY
          </div>
        )}
      </motion.div>

      {/* Narrative Info Box (Bottom left) */}
      <div className="absolute bottom-12 left-6 md:left-12 max-w-md z-30 bg-black/60 backdrop-blur-md border border-white/5 p-6 rounded-xl">
        <span className="font-mono text-xs text-neon-red tracking-[0.3em] font-bold block mb-2">
          {FINAL_BATTLE_DATA.subtitle}
        </span>
        <h3 className="font-display font-black text-2xl md:text-3xl text-white uppercase tracking-wide mb-3">
          {FINAL_BATTLE_DATA.title}
        </h3>
        <p className="font-body text-xs md:text-sm text-white/60 leading-relaxed">
          {FINAL_BATTLE_DATA.description}
        </p>
      </div>

      {/* Decorative Target specs (Top right) */}
      <div className="absolute top-12 right-6 md:right-12 hidden md:block font-mono text-[9px] text-white/30 z-30 text-right space-y-1">
        <p>LOCK_STRENGTH: 98.4%</p>
        <p>NEXUS_SYNC: 0.0034 SEC</p>
        <p>MAGNITUDE: 8.92 T-V</p>
      </div>
    </section>
  );
}
