'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ASSETS } from '@/constants/assets';

interface LoaderProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  'BOOTING INTEGRATED SYS...',
  'ESTABLISHING QUANTUM SYNC...',
  'DECRYPTING ARACHNE NET...',
  'CALIBRATING CHRONO DRIVE...',
  'RENDERING SUIT HUD...',
  'SYNCHRONIZING TIMELINES...',
  'ACCESS GRANTED.'
];

export default function Loader({ onComplete }: LoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { val: 0 };
      const totalLogs = BOOT_LOGS.length;
      
      const tl = gsap.timeline({
        onComplete: () => {
          // Exit Animation: Clip-path slide up wipe
          gsap.to(containerRef.current, {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
            duration: 1,
            ease: 'power4.inOut',
            onComplete: onComplete,
          });
        }
      });

      // 1. Animate percentage and progress ring
      tl.to(counter, {
        val: 100,
        duration: 2.5,
        ease: 'power2.out',
        onUpdate: () => {
          const roundedVal = Math.floor(counter.val);
          
          // Update percentage text
          if (numberRef.current) {
            numberRef.current.textContent = `${roundedVal}%`;
          }

          // Update SVG stroke-dashoffset (radius is 46, circumference ~289)
          if (ringRef.current) {
            const offset = 289 - (289 * roundedVal) / 100;
            ringRef.current.style.strokeDashoffset = `${offset}`;
          }

          // Cycle through logs based on progress
          if (logRef.current) {
            const logIdx = Math.min(Math.floor((counter.val / 100) * totalLogs), totalLogs - 1);
            if (logRef.current.textContent !== BOOT_LOGS[logIdx]) {
              // Quick fade up for logs
              gsap.fromTo(logRef.current, 
                { y: 15, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.15, ease: 'power1.out' }
              );
              logRef.current.textContent = BOOT_LOGS[logIdx];
            }
          }
        }
      });

      // 2. Pulse background glow and logo scale
      gsap.fromTo(logoRef.current,
        { scale: 0.8, opacity: 0.5 },
        { scale: 1, opacity: 1, duration: 2.5, ease: 'power2.out' }
      );

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020204] scanlines grid-overlay"
    >
      {/* Main Logo & Glowing Ring */}
      <div className="relative mb-8 flex items-center justify-center">
        {/* Glowing Aura background */}
        <div className="absolute h-40 w-40 rounded-full bg-neon-red/10 blur-[40px] animate-pulse" />
        
        {/* Rotating Technical Ring */}
        <svg className="absolute h-48 w-48 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke="rgba(255, 255, 255, 0.03)"
            strokeWidth="1.5"
            fill="transparent"
          />
          <circle
            ref={ringRef}
            cx="50"
            cy="50"
            r="46"
            stroke="#ff003c"
            strokeWidth="2"
            fill="transparent"
            strokeDasharray="289"
            strokeDashoffset="289"
            strokeLinecap="round"
            className="drop-shadow-[0_0_8px_rgba(255,0,60,0.5)]"
          />
        </svg>

        {/* Inner Cyber-Branding */}
        <div ref={logoRef} className="relative h-28 w-28 flex items-center justify-center border border-white/5 rounded-full bg-[#05050a]">
          <div className="relative h-16 w-16 opacity-90 flex items-center justify-center">
            {!logoError ? (
              <Image
                src={ASSETS.logo}
                alt="Arachne Logo"
                fill
                sizes="64px"
                priority
                className="object-contain"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="font-display font-black text-3xl tracking-widest text-neon-red text-glow-red">
                A
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Loading Stats / Logs */}
      <div className="w-80 font-mono text-xs text-center">
        <div className="flex justify-between items-center mb-2 text-white/50 border-b border-white/5 pb-1">
          <span className="tracking-widest">SYSTEM INITIALIZATION</span>
          <span ref={numberRef} className="text-neon-red font-bold">0%</span>
        </div>
        
        {/* Scrolling log text */}
        <div className="h-5 overflow-hidden text-[#00ff66] font-bold text-glow-green uppercase tracking-wide">
          <div ref={logRef}>
            BOOTING INTEGRATED SYS...
          </div>
        </div>

        {/* Futuristic Tech HUD Line */}
        <div className="mt-4 flex justify-between gap-1 text-[8px] text-white/20 font-light">
          <span>LAT_40.7128</span>
          <span>LNG_-74.0060</span>
          <span>NODE_P2P</span>
          <span>VER_2099.1.0</span>
        </div>
      </div>
    </div>
  );
}
