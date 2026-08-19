import React from 'react';
import {
  TreePine,
  Phone,
  Mail,
  MapPin,
  Heart,
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowUp
} from 'lucide-react';
import { ActivePage } from '../types';
import { WHATSAPP_PHONE, WHATSAPP_DISPLAY } from '../utils/whatsapp';
//import { soundFx } from '../utils/sound';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage }) => {
  const scrollToTop = () => {
    //soundFx.playWoodClick(700);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-amber-900/40 bg-stone-950/95 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[300px] bg-amber-700/20 rounded-full blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10 space-y-12">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* Brand Col (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-amber-900 border border-amber-500/40 flex items-center justify-center text-xl shadow-lg">
                🪵
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight">Woodlanthaya</span>
                <span className="ml-2 text-xs px-2 py-0.5 rounded-md bg-amber-950 text-amber-300 border border-amber-800 font-sinhala">
                  Woodලන්තය
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-stone-400 max-w-sm leading-relaxed">
              Premium handcrafted wooden crafts, custom-carved home decor, safe wooden toys, and personalized laser-engraved keychains proudly made in Moratuwa, Sri Lanka.
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs text-amber-300">
              <TreePine className="w-4 h-4 text-emerald-400" />
              <span>100% Seasoned Solid Ceylon Teak & Mahogany</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">Explore Store</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button
                  onClick={() => {
                    setActivePage('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-amber-200 transition cursor-pointer"
                >
                  Featured Crafts
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('custom-order');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-amber-200 transition cursor-pointer"
                >
                  Custom Engraving Studio
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-amber-200 transition cursor-pointer"
                >
                  Our Heritage & Artisans
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-amber-200 transition cursor-pointer"
                >
                  Contact & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">Craft Categories</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>Personalized Hardwood Keychains</li>
              <li>Handcrafted Elephant Statues</li>
              <li>Honeycomb Floating Wall Shelves</li>
              <li>Montessori Wooden Toys</li>
              <li>Laser Engraved Photo Plaques</li>
              <li>Sacred Mandala Wall Clocks</li>
            </ul>
          </div>

          {/* Direct WhatsApp Ordering */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">WhatsApp Hotline</h4>
            <p className="text-xs text-stone-400">Order directly with instant artisan consultation:</p>

            <a
              href={`https://wa.me/${WHATSAPP_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>

            <div className="text-[11px] text-stone-400 space-y-1">
              <p>📍 Moratuwa & Colombo, Sri Lanka</p>
              <p>🚚 Island-wide Cash on Delivery (COD)</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Woodlanthaya (Woodලන්තය). Handcrafted in Sri Lanka 🇱🇰 with pride.</p>

          <div className="flex items-center gap-4">
            <span className="text-amber-400/80 font-sinhala">ස්වභාවික දැව නිර්මාණ කලාව</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-stone-900 text-stone-400 hover:text-white border border-stone-800 transition flex items-center gap-1"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
