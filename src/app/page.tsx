'use client';

import { useState, useEffect } from 'react';
import Loader from '@/components/Loader/Loader';
import Hero from '@/components/Hero/Hero';
import CharacterReveal from '@/components/CharacterReveal/CharacterReveal';
import SuitShowcase from '@/components/SuitShowcase/SuitShowcase';
import Villains from '@/components/Villains/Villains';
import Multiverse from '@/components/Multiverse/Multiverse';
import FinalBattle from '@/components/FinalBattle/FinalBattle';
import CTA from '@/components/CTA/CTA';
import Footer from '@/components/Footer/Footer';
import { useLenis } from '@/hooks/useLenis';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const lenis = useLenis();

  // Stop page scrolling while loading is active
  useEffect(() => {
    if (lenis) {
      if (loading) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }
  }, [loading, lenis]);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <main className={`relative w-full min-h-screen bg-[#020204] ${loading ? 'h-screen overflow-hidden' : ''}`}>
      {/* Immersive Startup Loader overlay */}
      <Loader onComplete={handleLoadingComplete} />

      {/* Main Website Sections */}
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        {/* Navbar overlay brand */}
        <header className="fixed top-0 inset-x-0 z-40 bg-gradient-to-b from-[#020204]/80 to-transparent backdrop-blur-[2px] border-b border-white/[0.03]">
          <div className="container mx-auto px-6 h-20 flex items-center justify-between">
            <span className="font-mono text-xs text-white/50 tracking-[0.4em] font-bold">
              SYS // ARACHNE_2099
            </span>
            <div className="flex gap-3 text-[9px] font-mono border border-neon-red/30 bg-neon-red/5 px-3 py-1 rounded text-neon-red tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66] animate-pulse self-center" />
              <span>NEXUS CONNECTION : ACTIVE</span>
            </div>
          </div>
        </header>

        <Hero />
        <CharacterReveal />
        <SuitShowcase />
        <Villains />
        <Multiverse />
        <FinalBattle />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}
