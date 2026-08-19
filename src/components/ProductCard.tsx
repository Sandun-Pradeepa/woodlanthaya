import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Star,
  Plus,
  Minus,
  MessageCircle,
  Eye,
  Sparkles,
  ShoppingBag,
  Check,
  TreeDeciduous
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Product, CurrencyConfig } from '../types';
import { getProductWhatsAppUrl } from '../utils/whatsapp';
//import { soundFx } from '../utils/sound';

interface ProductCardProps {
  product: Product;
  currency: CurrencyConfig;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number, customNote?: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  onViewDetails,
  onAddToCart
}) => {
  const [quantity, setQuantity] = useState(1);
  const [customNote, setCustomNote] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [showCustomInput, setShowCustomInput] = useState(false);

  const displayPrice = Math.round(product.price * currency.rate).toLocaleString();
  const displayOriginalPrice = product.originalPrice
    ? Math.round(product.originalPrice * currency.rate).toLocaleString()
    : null;

  const handleIncrement = () => {
    //soundFx.playWoodClick(850);
    setQuantity((q) => Math.min(q + 1, 50));
  };

  const handleDecrement = () => {
    //soundFx.playWoodClick(700);
    setQuantity((q) => Math.max(q - 1, 1));
  };

  const handleBuyWhatsApp = () => {
    //soundFx.playChime();
    // Trigger celebratory confetti burst
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#D4A373', '#8B5A2B', '#22C55E', '#F59E0B']
    });

    const url = getProductWhatsAppUrl(product, quantity, customNote);
    window.open(url, '_blank');
  };

  const handleAddCart = () => {
    //soundFx.playWoodClick(950);
    setIsAdding(true);
    onAddToCart(product, quantity, customNote);
    setTimeout(() => setIsAdding(false), 1200);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between border border-amber-900/30 group relative shine-effect"
    >
      {/* Product Image & Badges */}
      <div className="relative aspect-4/3 sm:aspect-square overflow-hidden bg-stone-900">
        <img
          src={product.images[0]}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
        />

        {/* Glossy gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-black/30 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex flex-col gap-1">
            {product.isBestSeller && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500 text-stone-950 shadow-md">
                Best Seller
              </span>
            )}
            {product.customizable && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                Custom Engraving
              </span>
            )}
          </div>

          <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-black/60 backdrop-blur-md text-amber-200 border border-white/10 flex items-center gap-1">
            <TreeDeciduous className="w-3 h-3 text-amber-400" />
            <span className="truncate max-w-[100px]">{product.woodType.split(' ')[0]}</span>
          </span>
        </div>

        {/* Quick View Button on Hover */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            id={`quick-details-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              //soundFx.playWoodClick(800);
              onViewDetails(product);
            }}
            className="p-2 rounded-xl bg-stone-950/80 backdrop-blur-md text-amber-300 border border-amber-500/30 hover:bg-amber-600 hover:text-white transition shadow-lg cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>
        </div>
      </div>

      {/* Product Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-stone-400 mb-1.5">
            <span className="text-amber-400/90 font-medium tracking-wide uppercase text-[10px]">
              {product.category}
            </span>
            <div className="flex items-center gap-1 bg-amber-950/40 px-2 py-0.5 rounded-md border border-amber-800/30">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="font-bold text-amber-200 text-[11px]">{product.rating}</span>
              <span className="text-stone-500 text-[10px]">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3
            onClick={() => onViewDetails(product)}
            className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1 cursor-pointer"
          >
            {product.title}
          </h3>

          {/* Sinhala Sub-title if available */}
          {product.sinhalaTitle && (
            <p className="text-xs text-amber-200/60 font-sinhala line-clamp-1 mt-0.5">
              {product.sinhalaTitle}
            </p>
          )}

          {/* Short Description */}
          <p className="text-xs text-stone-300/80 line-clamp-2 mt-1.5 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Pricing Area */}
        <div className="pt-2 border-t border-amber-900/20">
          <div className="flex items-baseline gap-2">
            <span className="text-lg sm:text-xl font-extrabold text-amber-300">
              {currency.symbol} {displayPrice}
            </span>
            {displayOriginalPrice && (
              <span className="text-xs text-stone-500 line-through">
                {currency.symbol} {displayOriginalPrice}
              </span>
            )}
            <span className="text-[10px] text-emerald-400 font-medium ml-auto">
              In Stock
            </span>
          </div>

          {/* Optional Custom Engraving Input Toggle */}
          {product.customizable && (
            <div className="mt-2.5">
              {!showCustomInput ? (
                <button
                  type="button"
                  onClick={() => setShowCustomInput(true)}
                  className="text-[11px] text-amber-300/80 hover:text-amber-200 underline decoration-dotted flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>Add name/message to engrave</span>
                </button>
              ) : (
                <div className="space-y-1">
                  <input
                    type="text"
                    placeholder="Enter custom name / text..."
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    className="w-full text-xs bg-stone-900/90 border border-amber-700/40 rounded-lg px-2.5 py-1 text-white placeholder-stone-500 focus:outline-none focus:border-amber-400"
                  />
                  <p className="text-[9px] text-stone-400">Included in your WhatsApp order</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quantity Controls & Action Buttons */}
        <div className="space-y-2 pt-1">
          {/* Quantity Selector + Details Button */}
          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-xl bg-stone-900/90 border border-amber-900/40 p-1">
              <button
                type="button"
                id={`qty-minus-${product.id}`}
                onClick={handleDecrement}
                disabled={quantity <= 1}
                className="w-7 h-7 rounded-lg bg-stone-800 text-stone-300 hover:text-white hover:bg-stone-700 disabled:opacity-30 flex items-center justify-center transition cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-8 text-center text-xs font-bold text-amber-100">
                {quantity}
              </span>
              <button
                type="button"
                id={`qty-plus-${product.id}`}
                onClick={handleIncrement}
                className="w-7 h-7 rounded-lg bg-stone-800 text-stone-300 hover:text-white hover:bg-stone-700 flex items-center justify-center transition cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>

            {/* View Details Button */}
            <button
              type="button"
              id={`details-btn-${product.id}`}
              onClick={() => {
                //soundFx.playWoodClick(800);
                onViewDetails(product);
              }}
              className="flex-1 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-stone-200 text-xs font-semibold border border-white/10 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-stone-400" />
              <span>Details</span>
            </button>

            {/* Quick Add to Bag */}
            <button
              type="button"
              id={`add-bag-btn-${product.id}`}
              onClick={handleAddCart}
              title="Add to Cart"
              className="p-2 rounded-xl bg-amber-900/40 hover:bg-amber-800/60 text-amber-300 border border-amber-700/40 transition cursor-pointer"
            >
              {isAdding ? (
                <Check className="w-4 h-4 text-emerald-400 animate-bounce" />
              ) : (
                <ShoppingBag className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Primary WhatsApp Order Button (CRITICAL REQUIREMENT) */}
          <button
            type="button"
            id={`whatsapp-buy-btn-${product.id}`}
            onClick={handleBuyWhatsApp}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-950/60 border border-emerald-400/40 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Buy now via WhatsApp</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
