import dynamic from 'next/dynamic';
import { BRAND } from '../../lib/products';

const HeroSection = dynamic(
  () => import('../ui/hero-odyssey').then((mod) => mod.HeroSection),
  {
    ssr: false,
    loading: () => (
      <section className="min-h-[calc(100vh-4rem)] bg-navy flex items-center justify-center">
        <div className="font-orbitron text-cyan animate-pulse">Loading Aquamedi...</div>
      </section>
    ),
  }
);

export default function AquamediHero() {
  return (
    <HeroSection
      phone={BRAND.phone[0]}
      tagline={BRAND.tagline}
    />
  );
}
