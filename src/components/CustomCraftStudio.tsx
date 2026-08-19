import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Palette,
  Send,
  Check,
  TreePine,
  Type,
  MessageCircle,
  Layers,
  Flame,
  HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getCustomInquiryWhatsAppUrl } from '../utils/whatsapp';
//import { soundFx } from '../utils/sound';

export const CustomCraftStudio: React.FC = () => {
  const [engraveText, setEngraveText] = useState('Dilshan & Nimasha');
  const [subText, setSubText] = useState('2024.12.18 • With Love');
  const [craftType, setCraftType] = useState('Personalized Keychain');
  const [woodType, setWoodType] = useState('Ceylon Teak (තේක්ක)');
  const [fontStyle, setFontStyle] = useState<'cinzel' | 'serif' | 'sinhala' | 'mono'>('cinzel');
  const [finishStyle, setFinishStyle] = useState('Natural Beeswax Satin');

  const woodGradients: Record<string, { bg: string; textBurn: string; border: string }> = {
    'Ceylon Teak (තේක්ක)': {
      bg: 'from-amber-900 via-yellow-950 to-stone-900',
      textBurn: 'text-amber-200 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]',
      border: 'border-amber-700/60'
    },
    'Treated Mahogany (මහෝගනී)': {
      bg: 'from-amber-950 via-red-950 to-stone-950',
      textBurn: 'text-amber-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]',
      border: 'border-red-900/50'
    },
    'Golden Mara Hardwood (මාර)': {
      bg: 'from-amber-800 via-amber-900 to-yellow-950',
      textBurn: 'text-amber-300 drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)]',
      border: 'border-amber-600/50'
    },
    'Nordic Cured Pine (පයින්)': {
      bg: 'from-yellow-900/80 via-amber-950 to-stone-900',
      textBurn: 'text-amber-100 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]',
      border: 'border-amber-500/40'
    }
  };

  const currentWood = woodGradients[woodType] || woodGradients['Ceylon Teak (තේක්ක)'];

  const handleOrderStudioWhatsApp = () => {
    //soundFx.playChime();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#D4A373', '#8B5A2B', '#22C55E']
    });

    const details = `Craft: ${craftType}\nWood Species: ${woodType}\nFinish: ${finishStyle}\nEngraved Primary Text: "${engraveText}"\nSub-Text / Date: "${subText}"\nFont Style: ${fontStyle}`;
    const url = getCustomInquiryWhatsAppUrl(`Custom Studio Creation - ${craftType}`, details, woodType);
    window.open(url, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/70 border border-amber-600/40 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <Palette className="w-3.5 h-3.5 text-amber-400" />
          <span>Interactive Custom Woodcraft Studio</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Design Your <span className="text-amber-400">Personalized Piece</span>
        </h1>
        <p className="text-stone-300 text-sm sm:text-base font-sinhala">
          ඔබට කැමති නම හෝ වදන් ඇතුලත් කර දැව නිර්මාණය සජීවීව නරඹන්න
        </p>
      </div>

      {/* Main Studio Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Side: Live Wood Plank Preview (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel-warm rounded-3xl p-6 sm:p-8 border border-amber-900/40 shadow-2xl relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Live Laser Engraving Simulation
              </span>
              <span className="text-[11px] text-stone-400">100% Solid Ceylon Timber</span>
            </div>

            {/* Simulated Live Wood Plank with Realistic Grain & Burn */}
            <div
              className={`relative w-full aspect-16/9 sm:aspect-2/1 rounded-2xl bg-gradient-to-br ${currentWood.bg} ${currentWood.border} border-2 shadow-2xl p-8 flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-500`}
            >
              {/* Organic Wood Ring Overlays */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-400 via-amber-900 to-transparent pointer-events-none" />
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.4)_50%,transparent_100%)] pointer-events-none" />

              {/* Decorative Corner Screws/Rivets */}
              <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-amber-600/40 border border-amber-400/50 shadow-inner" />
              <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-amber-600/40 border border-amber-400/50 shadow-inner" />
              <div className="absolute bottom-4 left-4 w-3 h-3 rounded-full bg-amber-600/40 border border-amber-400/50 shadow-inner" />
              <div className="absolute bottom-4 right-4 w-3 h-3 rounded-full bg-amber-600/40 border border-amber-400/50 shadow-inner" />

              {/* Laser Engraved Simulated Typography */}
              <motion.div
                key={`${engraveText}-${fontStyle}-${woodType}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-2 z-10 px-4"
              >
                <h2
                  className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wider ${currentWood.textBurn} ${fontStyle === 'cinzel'
                      ? 'font-serif'
                      : fontStyle === 'sinhala'
                        ? 'font-sinhala'
                        : fontStyle === 'mono'
                          ? 'font-mono'
                          : 'font-sans'
                    }`}
                >
                  {engraveText || 'Your Custom Name'}
                </h2>

                {subText && (
                  <p className="text-xs sm:text-sm text-amber-300/80 font-medium tracking-widest uppercase">
                    {subText}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-center gap-2 text-[10px] text-amber-400/70">
                  <span>✦ Woodlanthaya Ceylon ✦</span>
                </div>
              </motion.div>

              {/* Brass Plate Badge if Keychain */}
              {craftType.includes('Keychain') && (
                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-amber-400/80 bg-amber-950 shadow-md" />
              )}
            </div>

            {/* Spec Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-stone-400 pt-3 border-t border-amber-900/30">
              <span>Craft: <strong className="text-amber-200">{craftType}</strong></span>
              <span>Timber: <strong className="text-amber-200">{woodType}</strong></span>
              <span>Finish: <strong className="text-amber-200">{finishStyle}</strong></span>
            </div>
          </div>
        </div>

        {/* Right Side: Customization Controls (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel-warm rounded-3xl p-6 sm:p-8 border border-amber-900/40 shadow-2xl space-y-5">
            <h3 className="text-xl font-bold text-white">Customization Options</h3>

            {/* 1. Primary Text */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-200">
                Primary Laser Text (Name / Words / License No):
              </label>
              <input
                type="text"
                value={engraveText}
                onChange={(e) => setEngraveText(e.target.value)}
                placeholder="Enter text to laser-etch..."
                className="w-full bg-stone-900/90 text-sm text-white rounded-xl px-3.5 py-2.5 border border-amber-700/40 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* 2. Sub-text / Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-200">
                Sub-Text / Date / Message (Optional):
              </label>
              <input
                type="text"
                value={subText}
                onChange={(e) => setSubText(e.target.value)}
                placeholder="e.g. 2024.12.18 / Best Wishes / With Love"
                className="w-full bg-stone-900/90 text-sm text-white rounded-xl px-3.5 py-2.5 border border-amber-700/40 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* 3. Craft Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-200">Select Craft Item:</label>
              <select
                value={craftType}
                onChange={(e) => {
                  //soundFx.playWoodClick(700);
                  setCraftType(e.target.value);
                }}
                className="w-full bg-stone-900/90 text-sm text-white rounded-xl px-3.5 py-2.5 border border-amber-700/40 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="Personalized Keychain">Personalized Dual-Tone Wooden Keychain (LKR 1,250)</option>
                <option value="Laser Photo Plaque">Laser Engraved Photo Plaque & Stand (LKR 4,200)</option>
                <option value="Custom Door / House Signboard">Carved House / Office Name Signboard (LKR 6,500)</option>
                <option value="Custom Serving & Charcuterie Board">Engraved Live-Edge Teak Serving Board (LKR 5,200)</option>
                <option value="Wall Clock Engraving">Engraved Wooden Wall Clock (LKR 7,400)</option>
              </select>
            </div>

            {/* 4. Wood Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-200">Choose Solid Timber:</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(woodGradients).map((wood) => (
                  <button
                    key={wood}
                    onClick={() => {
                      //soundFx.playWoodClick(800);
                      setWoodType(wood);
                    }}
                    className={`p-2.5 rounded-xl text-xs font-semibold text-left transition border cursor-pointer ${woodType === wood
                        ? 'bg-amber-900/60 text-amber-200 border-amber-400 shadow-md'
                        : 'bg-stone-900/80 text-stone-400 border-stone-800 hover:text-white'
                      }`}
                  >
                    {wood}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Font Style */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-200">Typography Mood:</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'cinzel', label: 'Classic' },
                  { id: 'serif', label: 'Modern' },
                  { id: 'sinhala', label: 'සිංහල' },
                  { id: 'mono', label: 'Minimal' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => {
                      //soundFx.playWoodClick(750);
                      setFontStyle(f.id as typeof fontStyle);
                    }}
                    className={`py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${fontStyle === f.id
                        ? 'bg-amber-700 text-white border-amber-400'
                        : 'bg-stone-900 text-stone-400 border-stone-800'
                      }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Order via WhatsApp Direct Button */}
            <div className="pt-2">
              <button
                id="studio-whatsapp-order-btn"
                onClick={handleOrderStudioWhatsApp}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-extrabold text-sm tracking-wide shadow-2xl shadow-emerald-950/80 border border-emerald-400/50 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Order this Custom Piece on WhatsApp</span>
              </button>
              <p className="text-[10px] text-center text-stone-400 mt-2">
                Our designer will share a high-res digital draft before carving!
              </p>
            </div>

          </div>
        </div>
      </div>
    </motion.div>
  );
};
