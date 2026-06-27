import Link from 'next/link';
import { Droplets } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy flex flex-col items-center justify-center px-4 text-center">
      <Droplets size={80} className="text-cyan mb-6" style={{ filter: 'drop-shadow(0 0 20px #00D4FF)' }} />
      <h1 className="font-orbitron text-6xl text-cyan font-bold">404</h1>
      <p className="text-gray-400 mt-4 text-xl">Page not found — like pure water, this page doesn&apos;t exist.</p>
      <Link href="/" className="btn-neon mt-8">Back to Home</Link>
    </div>
  );
}
