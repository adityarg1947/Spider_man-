import { ASSETS } from './assets';

export const HERO_DATA = {
  title: 'ARACHNE',
  subtitle: 'THE NEXT EVOLUTION OF DEFENSE',
  tagline: 'IN A MULTIVERSE OF CHAOS, ONE THREAD HOLDS REALITY TOGETHER.',
  ctaText: 'LAUNCH EXPERIENCE',
};

export const CHARACTER_DATA = {
  codename: 'ARACHNE-2099',
  realName: 'Aria Vance',
  origin: 'Born in the high-altitude corporate spires of Neo-Veridia, Aria Vance was a quantum bio-engineer who fused spider-DNA with nano-conductive mesh to survive a catastrophic lab breach. Now, she operates in the shadows, weaving quantum threads to patch dimensional tears across the multiverse.',
  stats: [
    { label: 'Quantum Sync', value: 96 },
    { label: 'Reflex Speed', value: 99 },
    { label: 'Combat Prowess', value: 88 },
    { label: 'Nano-Shielding', value: 92 },
  ],
};

export const SUITS_DATA = [
  {
    id: 1,
    name: 'Stealth Venom',
    tag: 'STEALTH PROTOCOL',
    description: 'Engineered for absolute invisibility. Uses carbon-fiber light deflection and active circuit sound dampening.',
    image: ASSETS.suit1,
    stats: { power: '85%', defense: '70%', speed: '98%', energy: '80%' },
    color: '#ff003c', // Red active glow
  },
  {
    id: 2,
    name: 'Quantum Chrono',
    tag: 'DIMENSIONAL ANCHOR',
    description: 'Equipped with a miniature chronal engine to warp local space-time, allowing short-range phasing and teleportation.',
    image: ASSETS.suit2,
    stats: { power: '90%', defense: '80%', speed: '95%', energy: '99%' },
    color: '#00d2ff', // Cyan active glow
  },
  {
    id: 3,
    name: 'Nanotech Crimson',
    tag: 'OVERDRIVE POWER',
    description: 'Forged from regenerative titanium nano-mesh. Can manifest physical energy shields and high-impact kinetic gauntlets.',
    image: ASSETS.suit3,
    stats: { power: '99%', defense: '95%', speed: '80%', energy: '90%' },
    color: '#ff5e00', // Orange active glow
  },
  {
    id: 4,
    name: 'Phantom Suit',
    tag: 'NEURAL NET PROTOCOL',
    description: 'Integrates directly with Aria\'s nervous system, multiplying her reaction time to nanoseconds. Sleek carbon fiber plating.',
    image: ASSETS.suit4,
    stats: { power: '80%', defense: '90%', speed: '99%', energy: '85%' },
    color: '#00ff66', // Emerald active glow
  },
  {
    id: 5,
    name: 'Advanced Hero',
    tag: 'NEXUS OVERDRIVE',
    description: 'The ultimate apex prototype, blending elements of stealth, nanotech, and quantum chronal synchronization. Forged for the final stand.',
    image: ASSETS.suit5,
    stats: { power: '100%', defense: '99%', speed: '100%', energy: '100%' },
    color: '#9333ea', // Purple active glow
  },
];

export const VILLAINS_DATA = [
  {
    id: 1,
    name: 'Tenebris',
    alias: 'THE SHADOW MANIPULATOR',
    description: 'A dark matter entity that feeds on raw energy. Tenebris can fold physical dimensions into absolute darkness, trapping entire sectors in localized voids.',
    image: ASSETS.villain1,
    accentColor: 'rgba(147, 51, 234, 0.6)', // Purple glow
    theme: 'purple',
    specs: ['Dark Matter Siphons', 'Dimensional Nullification', 'Void Spores'],
  },
  {
    id: 2,
    name: 'Vulcan',
    alias: 'THE CYBERNETIC WARMONGER',
    description: 'A rogue AI mainframe that hijacked a planetary smelting engine. Vulcan manifests as a heavy mechanical colossus of brass and steel, fueled by fusion fire.',
    image: ASSETS.villain2,
    accentColor: 'rgba(249, 115, 22, 0.6)', // Orange glow
    theme: 'orange',
    specs: ['Thermal Fusion Beam', 'Nanite Metal Regeneration', 'Kinetic Crushers'],
  },
  {
    id: 3,
    name: 'Glitch',
    alias: 'THE QUANTUM HORROR',
    description: 'A localized anomaly resulting from a failed temporal experiment. Glitch exists simultaneously across multiple timelines, flickering in and out of reality.',
    image: ASSETS.villain3,
    accentColor: 'rgba(34, 197, 94, 0.6)', // Green glow
    theme: 'green',
    specs: ['Temporal Glitching', 'Timeline Splitting', 'RGB Hysteresis Wave'],
  },
];

export const MULTIVERSE_DATA = {
  title: 'THE CORE OF MULTIVERSE',
  description: 'The Multiverse is not a collection of separate worlds, but a vibrating web of timelines. In the center lies the Quantum Web, the nexus that anchors all realities. When a thread snaps, a dimension decays.',
  dimensions: [
    { name: 'Earth-2099', status: 'STABLE', frequency: '89.4 Hz' },
    { name: 'Earth-Void', status: 'DECAYING', frequency: '0.2 Hz' },
    { name: 'Nexus Prime', status: 'CRITICAL', frequency: '142.8 Hz' },
  ]
};

export const FINAL_BATTLE_DATA = {
  title: 'THE FINAL CLASH',
  subtitle: 'COLLISION OF TIMELINES',
  description: 'As Tenebris, Vulcan, and Glitch converge on the Quantum Nexus, Arachne must initiate the Overdrive protocol. The battle for the future of every timeline begins now.',
};
