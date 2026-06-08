'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VILLAINS_DATA } from '@/constants';

export default function Villains() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  const handleImageError = (id: number) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    // Pin the inner container across the height of the outer section
    const pinTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      pin: '.villains-pin-wrapper',
      pinSpacing: true,
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        const index = Math.min(Math.floor(progress * 2.99), 2);
        setActiveIndex(index);
      },
    });

    return () => pinTrigger.kill();
  }, []);

  // HTML5 Canvas particles for smoke, embers, glitch lines
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    class Particle {
      x: number = 0;
      y: number = 0;
      size: number = 0;
      speedX: number = 0;
      speedY: number = 0;
      color: string = '';
      opacity: number = 0;
      decay: number = 0;

      constructor() {
        this.reset();
        this.y = Math.random() * height;
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 20;
        this.size = Math.random() * 4 + 1;
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.speedY = -(Math.random() * 2 + 0.5);
        this.opacity = Math.random() * 0.5 + 0.3;
        this.decay = Math.random() * 0.005 + 0.002;
        this.setColor();
      }

      setColor() {
        if (activeIndex === 0) {
          this.color = `rgba(168, 85, 247, ${this.opacity})`;
        } else if (activeIndex === 1) {
          this.color = `rgba(249, 115, 22, ${this.opacity})`;
          this.size = Math.random() * 3 + 1;
        } else {
          this.color = `rgba(34, 197, 94, ${this.opacity})`;
        }
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= this.decay;
        this.setColor();

        if (activeIndex === 0) {
          this.speedX += Math.sin(this.y * 0.01) * 0.05;
        }

        if (this.opacity <= 0 || this.y < 0) {
          this.reset();
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = activeIndex === 1 ? 8 : 2;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    const particleCount = 75;
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const drawGlitchLines = () => {
      if (activeIndex !== 2 || Math.random() > 0.15) return;
      ctx.fillStyle = 'rgba(34, 197, 94, 0.05)';
      const h = Math.random() * 80 + 10;
      const y = Math.random() * height;
      ctx.fillRect(0, y, width, h);

      if (Math.random() > 0.5) {
        ctx.fillStyle = '#22c55e';
        ctx.font = '10px monospace';
        ctx.fillText(
          Math.random().toString(36).substring(2, 12).toUpperCase(),
          Math.random() * width,
          Math.random() * height
        );
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      let baseGrad = ctx.createLinearGradient(0, 0, 0, height);
      baseGrad.addColorStop(0, '#020204');
      if (activeIndex === 0) {
        baseGrad.addColorStop(1, '#0c0517');
      } else if (activeIndex === 1) {
        baseGrad.addColorStop(1, '#1a0d03');
      } else {
        baseGrad.addColorStop(1, '#051408');
      }
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      drawGlitchLines();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeIndex]);

  const currentVillain = VILLAINS_DATA[activeIndex];

  const getThemeTextGlow = (theme: string) => {
    if (theme === 'purple') return 'text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]';
    if (theme === 'orange') return 'text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]';
    return 'text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]';
  };

  const getThemeBorderGlow = (theme: string) => {
    if (theme === 'purple') return 'neon-glow-purple border-purple-500/30';
    if (theme === 'orange') return 'neon-glow-orange border-orange-500/30';
    return 'neon-glow-green border-green-500/30';
  };

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[300vh] w-full bg-[#020204]"
    >
      {/* Pinned Wrapper viewport */}
      <div className="villains-pin-wrapper h-screen w-full sticky top-0 left-0 overflow-hidden flex items-center justify-center">
        
        {/* Interactive canvas background */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none" />

        {/* Foreground Layout */}
        <div className="container mx-auto px-6 max-w-7xl h-full flex flex-col justify-center relative z-10">
          
          {/* Header Title */}
          <div className="absolute top-12 left-6 md:left-12 z-20">
            <span className="font-mono text-xs text-white/30 tracking-[0.4em] block mb-1">WARNING: ANOMALIES</span>
            <h2 className="font-display font-black text-4xl md:text-5xl tracking-wide text-white uppercase">
              MULTIVERSE <span className="text-neon-red">THREATS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-16">
            
            {/* Left side: Villain Cinematic Poster Card */}
            <div className="lg:col-span-6 relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl z-10 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                  className={`w-full h-full relative rounded-2xl border ${getThemeBorderGlow(currentVillain.theme)} flex items-center justify-center`}
                >
                  {!imageErrors[currentVillain.id] ? (
                    <Image
                      src={currentVillain.image}
                      alt={currentVillain.name}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-center"
                      onError={() => handleImageError(currentVillain.id)}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[#06060c] grid-overlay flex flex-col items-center justify-center p-6 text-center">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase mb-2 font-bold" style={{ color: currentVillain.accentColor }}>
                        THREAT_VISUAL_OFFLINE
                      </span>
                      <span className="font-mono text-[8px] text-white/30 uppercase">FILE: villain-{currentVillain.id}.png</span>
                    </div>
                  )}
                  {/* Villain card dark overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right side: Threat stats & analysis details */}
            <div className="lg:col-span-6 flex flex-col justify-center text-left">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <span className="font-mono text-xs text-white/40 tracking-[0.3em] uppercase block mb-1">
                    {currentVillain.alias}
                  </span>
                  
                  <h3 className={`font-display font-black text-4xl md:text-6xl tracking-wide uppercase mb-6 ${getThemeTextGlow(currentVillain.theme)}`}>
                    {currentVillain.name}
                  </h3>

                  <p className="font-body text-sm md:text-base text-white/70 leading-relaxed mb-8 border-l border-white/10 pl-4 py-1">
                    {currentVillain.description}
                  </p>

                  <h4 className="font-mono text-xs text-white/50 tracking-widest mb-3 uppercase">
                    THREAT PROFILE / CAPABILITIES
                  </h4>

                  <ul className="space-y-2 font-mono text-xs text-white/80">
                    {currentVillain.specs.map((spec, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: currentVillain.accentColor }} />
                        <span>{spec.toUpperCase()}</span>
                      </li>
                    ))}
                  </ul>

                  {/* HUD Indicator dots */}
                  <div className="mt-12 flex gap-3">
                    {VILLAINS_DATA.map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          i === activeIndex 
                            ? 'w-8 bg-white' 
                            : 'w-2 bg-white/10'
                        }`} 
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>

        {/* Diagonal Scanlines and subtle HUD background grids */}
        <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none z-0" />
      </div>
    </section>
  );
}
