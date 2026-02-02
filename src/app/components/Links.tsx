import React from 'react';
import { ExternalLink, Video, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import toolboxImg from 'figma:asset/02b49e038d0090984b8339a5452aaeed65a50820.png';
import videoServicesImg from 'figma:asset/71402f78c152339c48237526083bfa118bfeab7a.png';

export const Links: React.FC = () => {
  return (
    <section className="py-20 bg-zinc-950 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* BLOCK ONE: MUSIC VIDEO SERVICES */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-32"
        >
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-semibold tracking-widest text-zinc-400 mb-6">
              <Video className="w-3 h-3" />
              MUSIC VIDEO SERVICES
            </div>
            <h2 className="text-3xl md:text-5xl font-light mb-6 tracking-tight leading-[1.1]" style={{ fontFamily: "'Bodoni Moda', serif" }}>
              Cinematic Visuals <br className="hidden md:block" /> for Your Music
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed max-w-xl font-light">
              Send me your song and I will create a <span className="text-white font-normal">stunning, cinematic, professional music video</span> using high-end footage from exclusive sources like artgrid.io.
            </p>
            <a
              href="https://fiverr.com/swaydesign"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold transition-transform hover:scale-105"
            >
              Get Your Music Video
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <div className="order-1 lg:order-2 relative group">
            <div className="absolute -inset-4 bg-zinc-900/50 rounded-3xl blur-2xl group-hover:bg-zinc-800/50 transition-colors"></div>
            <ImageWithFallback 
              src={videoServicesImg} 
              alt="Music Video Services Grid" 
              className="relative rounded-2xl shadow-2xl border border-zinc-800 w-full object-cover"
            />
          </div>
        </motion.div>

        {/* BLOCK TWO: MUSICIANS TOOLBOX */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-zinc-900/50 rounded-3xl blur-2xl group-hover:bg-zinc-800/50 transition-colors"></div>
            <ImageWithFallback 
              src={toolboxImg} 
              alt="Musicians Toolbox Resources" 
              className="relative rounded-2xl shadow-2xl border border-zinc-800 w-full object-cover"
            />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-semibold tracking-widest text-zinc-400 mb-6">
              <Sparkles className="w-3 h-3" />
              MUSICIANS TOOLBOX
            </div>
            <h2 className="text-3xl md:text-5xl font-light mb-6 tracking-tight leading-[1.1]" style={{ fontFamily: "'Bodoni Moda', serif" }}>
              The Independent <br className="hidden md:block" /> Artist’s Toolkit
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed font-light">
              A curated collection of professional resources designed to streamline your journey from creation to worldwide release.
            </p>
            
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {[
                "Spotify Strategy 2026",
                "I have a video, now what?",
                "100 Mindset Reframes",
                "Email Template Collection",
                "Content Calendar",
                "Audio Meditations & Affirmations"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://payhip.com/swaymusicians"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-full font-bold transition-all"
            >
              Access the Toolbox
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
