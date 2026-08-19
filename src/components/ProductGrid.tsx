import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Search,
  SlidersHorizontal,
  PackageSearch,
  CheckCircle2,
  TreePine
} from 'lucide-react';
import { Product, CurrencyConfig } from '../types';
import { ProductCard } from './ProductCard';
//import { soundFx } from '../utils/sound';

interface ProductGridProps {
  products: Product[];
  currency: CurrencyConfig;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number, customNote?: string) => void;
}

const CATEGORIES = [
  { id: 'All', label: 'All Crafts', sinhala: 'සියලුම', icon: '🪵' },
  { id: 'Keychains', label: 'Personalized Keychains', sinhala: 'යතුරු රඳවන', icon: '🔑' },
  { id: 'Home Decor', label: 'Home Decor & Shelves', sinhala: 'ගෘහ අලංකරණ', icon: '🏡' },
  { id: 'Wooden Toys', label: 'Montessori Toys', sinhala: 'ළමා සෙල්ලම් බඩු', icon: '🧸' },
  { id: 'Custom Gifts', label: 'Custom Gifts & Plaques', sinhala: 'සමරු ඵලක', icon: '🎁' },
  { id: 'Carved Wall Art', label: 'Carved Wall Art', sinhala: 'බිත්ති කැටයම්', icon: '🎨' }
];

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  currency,
  onViewDetails,
  onAddToCart
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory =
          selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();
        const matchesSearch =
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.woodType.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.sinhalaTitle && p.sinhalaTitle.includes(searchQuery));
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleCategorySelect = (catId: string) => {
    //soundFx.playWoodClick(700);
    setSelectedCategory(catId);
  };

  return (
    <section id="crafts-catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-950/60 border border-amber-700/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <TreePine className="w-3.5 h-3.5 text-amber-400" />
          <span>Curated Sri Lankan Craft Catalog</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Handcrafted with Passion & Precision
        </h2>
        <p className="text-sm sm:text-base text-stone-400 mt-2 font-sinhala">
          සෑම දැව නිර්මාණයක්ම පළපුරුදු ශිල්පීන් අතින් උසස් තත්වයෙන් නිමවා ඇත
        </p>
      </div>

      {/* Control Bar: Categories & Search */}
      <div className="glass-panel-warm rounded-2xl p-4 sm:p-5 mb-8 border border-amber-900/40 shadow-xl space-y-4">

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-filter-${cat.id.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleCategorySelect(cat.id)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${isSelected
                    ? 'bg-gradient-to-r from-amber-700 to-amber-900 text-white shadow-lg shadow-amber-950/70 border border-amber-500/50'
                    : 'bg-stone-900/80 text-stone-300 hover:text-white hover:bg-stone-800 border border-stone-800'
                  }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                {isSelected && (
                  <motion.span
                    layoutId="categoryActiveGlow"
                    className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Search & Sorting Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-amber-900/30">

          {/* Search Bar */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="product-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, wood type, decor..."
              className="w-full bg-stone-900/90 text-xs sm:text-sm text-white placeholder-stone-500 rounded-xl pl-9 pr-4 py-2 border border-amber-800/30 focus:outline-none focus:border-amber-400 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Sort Dropdown & Results Counter */}
          <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3 text-xs">
            <span className="text-stone-400">
              Showing <strong className="text-amber-300">{filteredProducts.length}</strong> items
            </span>

            <div className="flex items-center gap-1.5 bg-stone-900/90 px-3 py-1.5 rounded-xl border border-amber-800/30">
              <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
              <select
                id="product-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-transparent text-amber-200 font-medium focus:outline-none cursor-pointer"
              >
                <option value="featured" className="bg-stone-900 text-white">Featured</option>
                <option value="price-asc" className="bg-stone-900 text-white">Price: Low to High</option>
                <option value="price-desc" className="bg-stone-900 text-white">Price: High to Low</option>
                <option value="rating" className="bg-stone-900 text-white">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Cards Grid with Staggered Animations */}
      {filteredProducts.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                onViewDetails={onViewDetails}
                onAddToCart={onAddToCart}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="glass-panel-warm rounded-3xl p-12 text-center max-w-md mx-auto my-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-amber-950/70 border border-amber-700/40 flex items-center justify-center mx-auto text-amber-400">
            <PackageSearch className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">No wooden crafts found</h3>
          <p className="text-xs text-stone-400">
            We couldn't find items matching "{searchQuery}". Try clearing filters or request a bespoke custom design!
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="px-5 py-2 rounded-xl bg-amber-700 text-white text-xs font-semibold hover:bg-amber-600 transition"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Sri Lankan Craft Guarantee Strip */}
      <div className="mt-16 glass-panel rounded-2xl p-6 border border-amber-800/30 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-600/40 text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Can't find your exact dimensions or custom idea?</h4>
            <p className="text-xs text-stone-400">
              Send us your sketch, architectural requirements, or customized name details on WhatsApp for instant 3D consultation.
            </p>
          </div>
        </div>

        <a
          href="https://wa.me/94718817406?text=Hello%20Woodlanthaya!%20I%20have%20a%20special%20custom%20woodcraft%20request%20with%20custom%20dimensions"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold whitespace-nowrap shadow-md transition flex items-center gap-2"
        >
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </section>
  );
};
