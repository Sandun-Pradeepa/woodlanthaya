import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Truck, HeartHandshake, PhoneCall } from 'lucide-react';
import { WHATSAPP_PHONE } from '../utils/whatsapp';
//import { soundFx } from '../utils/sound';

interface HeroProps {
  onExploreClick: () => void;
  onCustomStudioClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onCustomStudioClick }) => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16 px-4 sm:px-6 lg:px-8">
      {/* Ambient Wood Warmth Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-600/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-amber-800/20 rounded-full blur-[100px]" />
        <div className="absolute top-20 right-10 w-[350px] h-[350px] bg-emerald-700/10 rounded-full blur-[110px]" />

        {/* Subtle wood texture grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#d4a373_1px,transparent_1px)] [background-size:24px_24px]"
        />
      </div>

      <div className="relative max-w-5xl mx-auto w-full text-center z-10">

        {/* Framer Motion Glassmorphic Hero Container */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-warm rounded-3xl p-8 sm:p-12 md:p-16 relative shine-effect shadow-2xl border border-amber-500/20"
          style={{ backgroundImage: "url('/assets/hero_banner.webp')", backgroundSize: "cover" }}
        >
          {/* Subtle Corner Accents */}
          <div className="absolute top-4 left-4 text-amber-500/40 text-xs font-mono">╔</div>
          <div className="absolute top-4 right-4 text-amber-500/40 text-xs font-mono">╗</div>
          <div className="absolute bottom-4 left-4 text-amber-500/40 text-xs font-mono">╚</div>
          <div className="absolute bottom-4 right-4 text-amber-500/40 text-xs font-mono">╝</div>

          {/* Top Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/80 border border-amber-600/40 text-amber-300 text-xs sm:text-sm font-medium mb-6 shadow-inner"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>Pure Handcrafted Artistry from Sri Lanka</span>
            <span className="text-amber-400/60 font-sinhala text-xs">| ශ්‍රී ලාංකීය දැව කර්මාන්තය</span>
          </motion.div>

          {/* Main Hero Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4 leading-[1.15]"
          >
            Timeless Wooden{' '}
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent underline decoration-amber-600/40 decoration-wavy decoration-2">
              Masterpieces
            </span>
          </motion.h1>

          {/* Sinhala Sub-flair & Description */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="space-y-3 max-w-2xl mx-auto mb-8"
          >
            <p className="text-lg sm:text-xl text-amber-100/90 font-medium font-sinhala">
              ස්වභාවික දැව නිර්මාණ කලාවේ උසස්ම නිමාව ඔබේ නිවසට
            </p>
            <p className="text-sm sm:text-base text-stone-300/90 leading-relaxed">
              Custom-carved home decor, personalized laser keychains, handcrafted wooden toys, and bespoke gifts made from cured Sri Lankan Teak, Mahogany, and Mara hardwoods.
            </p>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10"
          >
            {/* Explore Button */}
            <button
              id="hero-explore-btn"
              onClick={() => {
                //soundFx.playWoodClick(800);
                onExploreClick();
              }}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 hover:from-amber-500 hover:to-amber-700 text-white font-semibold text-sm sm:text-base shadow-xl shadow-amber-950/70 border border-amber-400/40 flex items-center gap-2.5 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer group"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Custom Studio CTA */}
            <button
              id="hero-custom-studio-btn"
              onClick={() => {
                //soundFx.playWoodClick(950);
                onCustomStudioClick();
              }}
              className="px-6 py-3.5 rounded-2xl bg-stone-900/80 hover:bg-stone-800 text-amber-200 font-semibold text-sm sm:text-base border border-amber-600/40 hover:border-amber-400 transition-all hover:scale-[1.02] cursor-pointer flex items-center gap-2"
            >
              <span>Custom Engravings</span>
              <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md">Bespoke</span>
            </button>

            {/* Direct WhatsApp Call */}
            <a
              id="hero-whatsapp-btn"
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                'Ayubowan Woodlanthaya! I would like to make an inquiry about a custom wooden craft 🪵'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-emerald-600/30 hover:bg-emerald-600/40 text-emerald-300 font-semibold text-sm sm:text-base border border-emerald-500/50 transition-all hover:scale-[1.02] flex items-center gap-2 shadow-lg shadow-emerald-950/40"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Direct</span>
            </a>
          </motion.div>

          {/* Key Trust Signals Bento Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-amber-900/40 text-left"
          >
            <div className="glass-card rounded-xl p-3.5 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-950/70 border border-amber-700/30 text-amber-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-amber-200">100% Solid Seasoned Wood</h4>
                <p className="text-[11px] text-stone-400">Teak, Mahogany & Mara - No synthetic ply</p>
              </div>
            </div>

            <div className="glass-card rounded-xl p-3.5 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-950/70 border border-amber-700/30 text-emerald-400">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-amber-200">Island-wide Fast Delivery</h4>
                <p className="text-[11px] text-stone-400">Colombo, Kandy, Galle & all districts</p>
              </div>
            </div>

            <div className="glass-card rounded-xl p-3.5 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-950/70 border border-amber-700/30 text-amber-300">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-amber-200">Custom Names & Engravings</h4>
                <p className="text-[11px] text-stone-400">Sinhala & English laser precision</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
