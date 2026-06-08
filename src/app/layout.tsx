import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import SmoothScrollProvider from '@/hooks/useLenis';
import './globals.css';

// Load cinematic technical header font
const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '700', '900'],
});

// Load clean body copy font
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'ARACHNE // Cinematic Multiverse Experience',
  description: 'Step into the Nexus Prime. Explore prototype combat suit specs, monitor dimensional anomalies, and join Aria Vance in the final clash to secure the threads of the Multiverse.',
  keywords: ['Superhero', 'Cinematic Universe', 'Next.js', 'React', 'GSAP', 'R3F', 'Three.js', 'Framer Motion', 'Lenis Smooth Scroll'],
  authors: [{ name: 'Arcane Systems' }],
  openGraph: {
    title: 'ARACHNE // Cinematic Multiverse Experience',
    description: 'An interactive, Awwwards-inspired immersive showcase of the next evolution in defense systems.',
    type: 'website',
    url: 'https://arachne-universe.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased scroll-smooth">
      <body className={`${outfit.variable} ${inter.variable} min-h-full bg-background text-foreground selection:bg-neon-red selection:text-white`}>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
