import React from 'react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { motion } from 'motion/react';
import bgImage from 'figma:asset/5495591645f17b87aca71a2307c7397bf53a612c.png';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src={bgImage}
          alt="Recording Studio Microphone"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-grayscale-[0.2]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/20 to-zinc-950"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <p className="text-white/80 font-medium tracking-[0.6em] uppercase mb-8 text-xs sm:text-sm drop-shadow-md" style={{ fontFamily: "'Inter', sans-serif" }}>
            By Sway Design
          </p>
          <h1 className="text-white text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[-0.03em] mb-10 leading-none drop-shadow-2xl whitespace-nowrap" style={{ fontFamily: "'Bodoni Moda', serif" }}>
            Sway Musicians
          </h1>
          <div className="w-24 h-[1px] bg-white/20 mx-auto mb-10"></div>
          <p className="text-white/80 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed font-light tracking-wide drop-shadow-lg" style={{ fontFamily: "'Inter', sans-serif" }}>
            Professional music video services and <span className="text-white">essential digital resources</span> for the modern independent artist.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
