export const ASSETS = {
  heroBg: '/images/hero-bg.png',
  characterReveal: '/images/character-reveal.png',
  suit1: '/images/suit-1-stealth-venom.jpg',
  suit2: '/images/suit-2-quantum-chrono.jpg',
  suit3: '/images/suit-3-nanotech-crimson.jpg',
  suit4: '/images/suit-4-phantom-stealth-v2.jpg',
  suit5: '/images/suit-5-advanced-hero.jpg',
  villain1: '/images/villain-1.png',
  villain2: '/images/villain-2.png',
  villain3: '/images/villain-3.png',
  multiversePortal: '/images/multiverse-portal.png',
  finalBattle: '/images/final-battle.png',
  ctaBg: '/images/cta-bg.png',
  logo: '/images/logo.png',
};

export type AssetKey = keyof typeof ASSETS;
export const assets = ASSETS; // Export lowercase mapping for compatibility
