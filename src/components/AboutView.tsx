import React from 'react';
import { motion } from 'motion/react';
import {
  TreePine,
  Sparkles,
  Truck,
  ShieldCheck,
  Heart,
  Award,
  Leaf,
  Compass,
  Wrench,
  Users,
  CheckCircle2
} from 'lucide-react';
//import { soundFx } from '../utils/sound';

export const AboutView: React.FC = () => {
  const features = [
    {
      icon: TreePine,
      title: '100% Solid Natural Wood',
      sinhala: 'ස්වභාවික තේක්ක හා මහෝගනී',
      desc: 'We exclusively carve from seasoned Ceylon Teak, treated Mahogany, Mara, and Rubberwood. Never synthetic chipboard or MDF.'
    },
    {
      icon: Sparkles,
      title: 'Bespoke Custom Engraving',
      sinhala: 'අභිරුචි ලේසර් කැටයම්',
      desc: 'Precision laser engraving combined with traditional chisel hand-carving. Names, vehicle plates, wedding dates in Sinhala & English.'
    },
    {
      icon: Truck,
      title: 'Island-wide Safe Delivery',
      sinhala: 'දිවයින පුරා සුරක්ෂිත බෙදාහැරීම',
      desc: 'Double-cushioned eco-friendly packaging ensuring every fine wood contour arrives pristine to your doorstep with Cash on Delivery.'
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly & Non-Toxic',
      sinhala: 'පරිසර හිතකාමී ස්වභාවික නිමාව',
      desc: 'Finished with organic virgin coconut oils, beeswax, and low-VOC sealants safe for curious toddlers and pets.'
    }
  ];

  const artisans = [
    {
      name: 'Sunil Weerasinghe',
      role: 'Master Sculptor & Joinery Artisan',
      experience: '28+ Years in Moratuwa Woodcraft',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      quote: 'Wood has a spirit. When you carve with patience, the grain tells its own timeless story.'
    },
    {
      name: 'Tharindu Fernando',
      role: 'Laser Engraving & Design Technologist',
      experience: '8+ Years Precision CAD/CAM',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      quote: 'Blending modern digital typography with authentic Ceylon teak texture.'
    },
    {
      name: 'Kavindi Bandara',
      role: 'Finishing & Organic Oil Specialist',
      experience: '6+ Years Hand Polishing',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      quote: 'Every piece gets coated with pure beeswax to bring out that deep amber glow.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Ethical Sourcing',
      desc: 'Selecting certified fallen or plantation timber (Teak, Mara, Mahogany) across Sri Lankan estates.'
    },
    {
      number: '02',
      title: 'Kiln Seasoning',
      desc: 'Moisture level calibrated below 12% to prevent warping, cracking, or tropical humidity damage.'
    },
    {
      number: '03',
      title: 'Carving & Laser Art',
      desc: 'Hand sculpting intricate floral curves and laser etching custom names with 0.1mm micro accuracy.'
    },
    {
      number: '04',
      title: 'Beeswax Hand Polish',
      desc: 'Triple-sanded and conditioned with organic beeswax and coconut oil for a silky tactile feel.'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16"
    >
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/70 border border-amber-600/40 text-amber-300 text-xs font-semibold uppercase tracking-wider"
        >
          <Compass className="w-3.5 h-3.5 text-amber-400" />
          <span>Our Heritage & Craftsmanship</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          The Story of <span className="text-amber-400">Woodlanthaya</span>
        </motion.h1>

        <p className="text-stone-300 text-sm sm:text-base font-sinhala">
          සාම්ප්‍රදායික දැව ශිල්පීය හැකියාව නවීන මෝස්තර සමග මුසු වූ අපේ ගමන
        </p>
      </div>

      {/* 'Our Story' Glassy Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel-warm rounded-3xl p-8 sm:p-12 border border-amber-900/40 shadow-2xl relative overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Reviving Ancient Sri Lankan Woodcraft with Modern Soul
            </h2>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Born in Moratuwa—the historical heartland of Sri Lankan carpentry and timber art—<strong>Woodlanthaya (Woodලන්තය)</strong> was founded with a single mission: to craft enduring, heirloom-quality wooden masterpieces that bring warmth, natural elegance, and personalized memories into everyday homes.
            </p>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              In an era overflowing with disposable plastic and synthetic boards, we cherish the honest weight of solid Ceylon Teak, the dark aromatic depth of seasoned Mahogany, and the golden grains of local Mara wood. Every creation is touched by experienced artisans and finished with non-toxic, pet-safe plant oils.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-amber-200">
              <span className="flex items-center gap-1.5 bg-amber-950/60 px-3 py-1.5 rounded-xl border border-amber-800/40">
                <Award className="w-4 h-4 text-amber-400" />
                Moratuwa Artisan Certified
              </span>
              <span className="flex items-center gap-1.5 bg-amber-950/60 px-3 py-1.5 rounded-xl border border-amber-800/40">
                <Leaf className="w-4 h-4 text-emerald-400" />
                100% Sustainable Plantation Timber
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden aspect-4/3 border border-amber-500/30 shadow-2xl">
              <img
                src="/assets/hero_banner.webp?auto=format&fit=crop&w=800&q=80"
                alt="Woodcraft Artisan at work"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 glass-panel rounded-xl p-3 border border-amber-500/40 shadow-xl max-w-[200px]">
              <p className="text-[11px] font-bold text-amber-300">5,000+ Crafts Shipped</p>
              <p className="text-[10px] text-stone-400">Across all 9 provinces in Sri Lanka 🇱🇰</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 'Why Choose Us' Feature Grid */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Why Choose Woodlanthaya?</h2>
          <p className="text-xs sm:text-sm text-stone-400 font-sinhala mt-1">
            ඔබේ නිවසටත් අපේ සුවිශේෂී දැව නිමැවුම් තෝරාගත යුත්තේ ඇයි?
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="glass-card rounded-2xl p-6 border border-amber-900/30 hover:border-amber-500/40 flex flex-col justify-between space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-950/80 border border-amber-600/30 text-amber-400 flex items-center justify-center shadow-lg">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">{feat.title}</h3>
                  <p className="text-xs text-amber-300/70 font-sinhala mb-2">{feat.sinhala}</p>
                  <p className="text-xs text-stone-300/80 leading-relaxed">{feat.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Our Crafting Process Timeline */}
      <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-amber-900/30 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-white">Our 4-Step Crafting Journey</h3>
          <p className="text-xs text-stone-400">From raw seasoned log to your living room showcase</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, idx) => (
            <div key={idx} className="relative p-4 rounded-2xl bg-stone-900/60 border border-amber-800/20">
              <span className="text-2xl font-black text-amber-500/30 font-mono block mb-2">{s.number}</span>
              <h4 className="text-sm font-bold text-amber-200 mb-1">{s.title}</h4>
              <p className="text-xs text-stone-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 'Our Team & Master Artisans' */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-semibold uppercase mb-1">
            <Users className="w-4 h-4" />
            <span>The Hands Behind The Magic</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Meet Our Master Craftsmen</h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Passionate carpenters, CNC laser operators, and hand polishers dedicated to perfection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {artisans.map((art, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="glass-card rounded-2xl p-6 text-center space-y-4 border border-amber-900/30 hover:border-amber-600/40"
            >
              {/* Circular profile image with wood accent ring */}
              <div className="relative w-24 h-24 mx-auto rounded-full p-1 bg-gradient-to-tr from-amber-600 to-amber-900 shadow-xl">
                <img
                  src={art.image}
                  alt={art.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              <div>
                <h3 className="text-base font-bold text-white">{art.name}</h3>
                <p className="text-xs text-amber-400 font-semibold">{art.role}</p>
                <p className="text-[11px] text-stone-400 mt-0.5">{art.experience}</p>
              </div>

              <p className="text-xs text-stone-300 italic bg-stone-950/60 p-3 rounded-xl border border-amber-900/20">
                "{art.quote}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
