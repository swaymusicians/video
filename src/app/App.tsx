import React from 'react';
import { Hero } from '@/app/components/Hero';
import { Links } from '@/app/components/Links';
import { Footer } from '@/app/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans selection:bg-white selection:text-black relative">
      {/* Cinematic Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      <main className="relative z-10">
        <Hero />
        <Links />
      </main>
      <Footer />
    </div>
  );
}
