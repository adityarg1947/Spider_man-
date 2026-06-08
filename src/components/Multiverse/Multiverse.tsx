'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ASSETS } from '@/constants/assets';
import { MULTIVERSE_DATA } from '@/constants';

// Dynamically import Three.js cosmic portal
const PortalCanvas = dynamic(() => import('./PortalCanvas'), { ssr: false });

export default function Multiverse() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [bgError, setBgError] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Track scroll position of the section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Convert scroll progress into normalized values
  const [progressVal, setProgressVal] = useState(0);
  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setProgressVal(Math.max(0, Math.min(v, 1)));
    });
  }, [scrollYProgress]);

  // Parallax shifts for background image
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.35]);
  const bgY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  // Different floating parallax translations for dimension cards
  const card1Y = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const card2Y = useTransform(scrollYProgress, [0, 1], [220, -80]);
  const card3Y = useTransform(scrollYProgress, [0, 1], [60, -160]);

  const getStatusColor = (status: string) => {
    if (status === 'STABLE') return 'text-neon-green border-neon-green/30 bg-neon-green/5';
    if (status === 'DECAYING') return 'text-neon-orange border-neon-orange/30 bg-neon-orange/5';
    return 'text-neon-red border-neon-red/30 bg-neon-red/5';
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[140vh] w-full flex items-center justify-center bg-[#020204] py-32 overflow-hidden"
    >
      {/* Background Portal Image with Parallax */}
      <motion.div 
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 w-full h-full opacity-35 z-0"
      >
        {!bgError ? (
          <Image
            src={ASSETS.multiversePortal}
            alt="Dimensional Portal Background"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-center"
            onError={() => setBgError(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-[#06060c] grid-overlay flex flex-col items-center justify-center">
            <span className="font-mono text-[9px] text-neon-purple text-glow-purple tracking-[0.2em] uppercase">PORTAL_BACKPLATE_OFFLINE</span>
          </div>
        )}
        {/* Layered dark gradients for overlay blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020204] via-transparent to-[#020204]" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#020204]/50 to-[#020204]" />
      </motion.div>

      {/* R3F Orbiting Cosmic Particles Portal */}
      {mounted && <PortalCanvas scrollProgress={progressVal} />}

      {/* Grid line scanner overlay */}
      <div className="absolute inset-0 grid-overlay opacity-[0.15] pointer-events-none z-10" />

      {/* Core Typography overlay */}
      <div className="container mx-auto px-6 max-w-7xl relative z-20 flex flex-col items-center text-center">
        
        {/* Section title header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mb-16 md:mb-24"
        >
          <span className="font-mono text-xs text-neon-blue tracking-[0.4em] block mb-3 uppercase">
            SEC_IDENT // TIMELINES
          </span>
          <h2 className="font-display font-black text-4xl md:text-6xl tracking-wide text-white uppercase mb-6">
            THE MULTIVERSE <span className="text-neon-purple text-glow-purple">PORTAL</span>
          </h2>
          <p className="font-body text-sm md:text-base text-white/70 leading-relaxed tracking-wide">
            {MULTIVERSE_DATA.description}
          </p>
        </motion.div>

        {/* Floating Holographic Dimension Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
          
          {/* Dimension Card 1 */}
          <motion.div 
            style={{ y: card1Y }}
            className="glass-panel rounded-xl p-6 border border-white/5 text-left relative flex flex-col justify-between h-72 shadow-2xl backdrop-blur-md"
          >
            <div className="absolute top-4 right-4 text-[8px] font-mono text-white/30">
              TIMELINE_01
            </div>
            <div>
              <span className={`inline-block font-mono text-[9px] font-bold px-2 py-0.5 border rounded mb-4 ${getStatusColor(MULTIVERSE_DATA.dimensions[0].status)}`}>
                {MULTIVERSE_DATA.dimensions[0].status}
              </span>
              <h3 className="font-display font-black text-2xl tracking-wide text-white mb-2">
                {MULTIVERSE_DATA.dimensions[0].name}
              </h3>
              <p className="font-mono text-[10px] text-white/40 uppercase">
                FREQ_SYNC: {MULTIVERSE_DATA.dimensions[0].frequency}
              </p>
            </div>
            <div className="border-t border-white/5 pt-3 mt-4 text-[8px] font-mono text-white/20 flex justify-between">
              <span>LATENCY: 0.04ms</span>
              <span>GRID: ACTIVE</span>
            </div>
          </motion.div>

          {/* Dimension Card 2 */}
          <motion.div 
            style={{ y: card2Y }}
            className="glass-panel rounded-xl p-6 border border-white/5 text-left relative flex flex-col justify-between h-72 shadow-2xl backdrop-blur-md"
          >
            <div className="absolute top-4 right-4 text-[8px] font-mono text-white/30">
              TIMELINE_02
            </div>
            <div>
              <span className={`inline-block font-mono text-[9px] font-bold px-2 py-0.5 border rounded mb-4 ${getStatusColor(MULTIVERSE_DATA.dimensions[1].status)}`}>
                {MULTIVERSE_DATA.dimensions[1].status}
              </span>
              <h3 className="font-display font-black text-2xl tracking-wide text-white mb-2">
                {MULTIVERSE_DATA.dimensions[1].name}
              </h3>
              <p className="font-mono text-[10px] text-white/40 uppercase">
                FREQ_SYNC: {MULTIVERSE_DATA.dimensions[1].frequency}
              </p>
            </div>
            <div className="border-t border-white/5 pt-3 mt-4 text-[8px] font-mono text-white/20 flex justify-between">
              <span>LATENCY: --</span>
              <span>GRID: OFFLINE</span>
            </div>
          </motion.div>

          {/* Dimension Card 3 */}
          <motion.div 
            style={{ y: card3Y }}
            className="glass-panel rounded-xl p-6 border border-white/5 text-left relative flex flex-col justify-between h-72 shadow-2xl backdrop-blur-md"
          >
            <div className="absolute top-4 right-4 text-[8px] font-mono text-white/30">
              TIMELINE_03
            </div>
            <div>
              <span className={`inline-block font-mono text-[9px] font-bold px-2 py-0.5 border rounded mb-4 ${getStatusColor(MULTIVERSE_DATA.dimensions[2].status)}`}>
                {MULTIVERSE_DATA.dimensions[2].status}
              </span>
              <h3 className="font-display font-black text-2xl tracking-wide text-white mb-2">
                {MULTIVERSE_DATA.dimensions[2].name}
              </h3>
              <p className="font-mono text-[10px] text-white/40 uppercase">
                FREQ_SYNC: {MULTIVERSE_DATA.dimensions[2].frequency}
              </p>
            </div>
            <div className="border-t border-white/5 pt-3 mt-4 text-[8px] font-mono text-white/20 flex justify-between">
              <span>LATENCY: 8.92ms</span>
              <span>GRID: FLUCTUATING</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
