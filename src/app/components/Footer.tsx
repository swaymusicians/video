import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-white font-light tracking-widest text-3xl mb-8 uppercase" style={{ fontFamily: "'Bodoni Moda', serif" }}>Sway Musicians</h3>
        <p className="text-zinc-500 text-sm mb-12 tracking-widest font-light">EST. 2026 — BY SWAY DESIGN</p>
        <p className="text-zinc-500 text-sm mb-8 max-w-md mx-auto">
          Crafting the visual and strategic identity of independent music. 
          A project by <a href="https://fiverr.com/swaydesign" target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-white underline underline-offset-4 transition-colors">Sway Design</a>.
        </p>
        <div className="flex justify-center gap-8 mb-12">
          <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs uppercase tracking-widest font-medium">Privacy</a>
          <a href="#" className="text-zinc-500 hover:text-white transition-colors text-xs uppercase tracking-widest font-medium">Terms</a>
          <a href="mailto:hello@swaydesign.com" className="text-zinc-500 hover:text-white transition-colors text-xs uppercase tracking-widest font-medium">Contact</a>
        </div>
        <div className="text-zinc-700 text-[10px] uppercase tracking-[0.2em]">
          &copy; {currentYear} Sway Musicians. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
