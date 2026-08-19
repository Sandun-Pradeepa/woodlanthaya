import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Sparkles,
  Menu,
  X,
  Volume2,
  VolumeX,
  Phone,
  Flame,
  Compass,
  Info,
  Mail,
  Palette
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ActivePage, CurrencyConfig } from '../types';
//import { soundFx } from '../utils/sound';
import { WHATSAPP_PHONE } from '../utils/whatsapp';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  cartCount: number;
  openCart: () => void;
  currency: CurrencyConfig;
  setCurrency: (c: CurrencyConfig) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

const currencies: CurrencyConfig[] = [
  { code: 'LKR', symbol: 'Rs.', rate: 1 },
  { code: 'USD', symbol: '$', rate: 0.0033 },
  { code: 'EUR', symbol: '€', rate: 0.0031 },
  { code: 'GBP', symbol: '£', rate: 0.0026 },
  { code: 'AUD', symbol: 'A$', rate: 0.0051 }
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  cartCount,
  openCart,
  currency,
  setCurrency,
  soundEnabled,
  setSoundEnabled
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home' as ActivePage, label: 'Home', sinhala: 'මුල් පිටුව', icon: Compass },
    //{ id: 'custom-order' as ActivePage, label: 'Custom Studio', sinhala: 'නම කොටන්න', icon: Palette, badge: 'New' },
    { id: 'about' as ActivePage, label: 'Our Story', sinhala: 'අප ගැන', icon: Info },
    { id: 'contact' as ActivePage, label: 'Contact Us', sinhala: 'විමසීම්', icon: Mail }
  ];

  const handleNavClick = (page: ActivePage) => {
    //soundFx.playWoodClick(900);
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    //soundFx.enabled = next;
    //if (next) soundFx.playChime();
  };

  return (
    <>
      {/* Top Banner with Sri Lankan Craft Pride */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 text-amber-200/90 text-xs py-1.5 px-4 border-b border-amber-900/30 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span>100% Solid Sri Lankan Teak & Mahogany Crafts • Island-wide Cash on Delivery (COD)</span>
        <span className="hidden md:inline text-amber-400 font-semibold">• WhatsApp: +94 71 881 7406</span>
      </div>

      {/* Main Sticky Glass Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled
          ? 'glass-panel-warm border-b border-amber-900/40 shadow-2xl py-2.5'
          : 'bg-stone-950/70 backdrop-blur-md border-b border-white/5 py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-amber-600 via-amber-800 to-stone-950 border border-amber-500/40 flex items-center justify-center shadow-lg shadow-amber-950/60 group-hover:scale-105 transition-transform">
              <span className="text-xl sm:text-2xl">🪵</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                  Woodlanthaya
                </span>
                <span className="text-xs px-1.5 py-0.5 rounded-full bg-amber-900/60 text-amber-300 border border-amber-700/40 font-sinhala">
                  Woodලන්තය
                </span>
              </div>
              <p className="text-[10px] text-amber-300/70 tracking-wider uppercase font-medium">
                Handcrafted in Sri Lanka 🇱🇰
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${isActive
                    ? 'text-amber-200 bg-amber-900/40 border border-amber-600/30 shadow-inner'
                    : 'text-stone-300 hover:text-white hover:bg-white/5'
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-stone-400'}`} />
                  <span>{link.label}</span>
                  {/*link.badge && (
                    <span className="text-[10px] px-1.5 py-0.2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full animate-pulse">
                      {link.badge}
                    </span>
                  )*/}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Currency Selector
            <div className="relative">
              <select
                id="currency-selector"
                value={currency.code}
                onChange={(e) => {
                  const sel = currencies.find((c) => c.code === e.target.value);
                  if (sel) {
                    setCurrency(sel);
                    soundFx.playWoodClick(600);
                  }
                }}
                className="bg-stone-900/80 text-amber-200 text-xs font-semibold rounded-lg px-2 py-1.5 border border-amber-800/40 focus:outline-none focus:border-amber-500 cursor-pointer appearance-none pr-5 hover:bg-stone-800 transition"
              >
                {currencies.map((c) => (
                  <option key={c.code} value={c.code} className="bg-stone-900 text-white">
                    {c.code} ({c.symbol})
                  </option>
                ))}
              </select>
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none text-[8px] text-amber-400">
                ▼
              </div>
            </div> */}

            {/* Sound Toggle
            <button
              id="sound-toggle-btn"
              onClick={toggleSound}
              title={soundEnabled ? 'Mute woodblock sounds' : 'Enable wooden audio feedback'}
              className={`p-2 rounded-xl border transition cursor-pointer ${soundEnabled
                  ? 'bg-amber-950/60 text-amber-400 border-amber-700/40'
                  : 'bg-stone-900/60 text-stone-500 border-stone-800'
                }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button> */}

            {/* Direct WhatsApp Callout Button */}
            <a
              id="header-whatsapp-cta"
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                'Hello Woodlanthaya! I would like to inquire about your handcrafted wooden products and custom orders 🪵🇱🇰'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600/30 text-xs font-medium transition shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Us</span>
            </a>

            {/* Cart Button with Count Badge */}
            <button
              id="cart-drawer-trigger"
              onClick={() => {
                //soundFx.playWoodClick(750);
                openCart();
              }}
              className="relative p-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-600 hover:to-amber-800 text-white border border-amber-500/40 shadow-lg shadow-amber-950/50 flex items-center justify-center transition-all cursor-pointer group"
            >
              <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-500 text-stone-950 font-bold text-xs flex items-center justify-center border-2 border-stone-950 shadow-md"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => {
                //soundFx.playWoodClick(650);
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden p-2 rounded-xl bg-stone-900/90 text-stone-300 border border-stone-700/50 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-amber-900/30 bg-stone-950/95 backdrop-blur-2xl px-4 py-4 space-y-2"
            >
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition cursor-pointer ${isActive
                      ? 'bg-amber-900/50 text-amber-200 border border-amber-600/40'
                      : 'text-stone-300 hover:bg-white/5'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-stone-400'}`} />
                      <span>{link.label}</span>
                      <span className="text-xs text-stone-500 font-sinhala">{link.sinhala}</span>
                    </div>
                    {/*link.badge && (
                      <span className="text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full">
                        {link.badge}
                      </span>
                    )*/}
                  </button>
                );
              })}

              <div className="pt-2 border-t border-stone-800 flex items-center justify-between">
                <a
                  href={`https://wa.me/${WHATSAPP_PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-emerald-400 text-xs font-semibold py-2 px-3 bg-emerald-950/40 rounded-lg border border-emerald-800/40"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Direct WhatsApp: +94 71 881 7406</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
