import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Star,
  MessageCircle,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Check,
  Sparkles,
  TreePine,
  Ruler,
  Weight,
  Layers,
  Heart,
  Share2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Product, CurrencyConfig } from '../types';
import { getProductWhatsAppUrl } from '../utils/whatsapp';
//import { soundFx } from '../utils/sound';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  currency: CurrencyConfig;
  onBack: () => void;
  onSelectProduct: (p: Product) => void;
  onAddToCart: (product: Product, quantity: number, customNote?: string) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  allProducts,
  currency,
  onBack,
  onSelectProduct,
  onAddToCart
}) => {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [customEngraving, setCustomEngraving] = useState('');
  const [isAdded, setIsAdded] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'care'>('details');

  const displayPrice = Math.round(product.price * currency.rate).toLocaleString();
  const displayOriginalPrice = product.originalPrice
    ? Math.round(product.originalPrice * currency.rate).toLocaleString()
    : null;

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && (p.category === product.category || p.isFeatured))
    .slice(0, 4);

  const handleOrderWhatsApp = () => {
    //soundFx.playChime();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#D4A373', '#8B5A2B', '#22C55E']
    });
    const url = getProductWhatsAppUrl(product, quantity, customEngraving);
    window.open(url, '_blank');
  };

  const handleAddToCart = () => {
    //soundFx.playWoodClick(900);
    setIsAdded(true);
    onAddToCart(product, quantity, customEngraving);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleShare = () => {
    //soundFx.playWoodClick(700);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      {/* Top Back Navigation Bar */}
      <div className="flex items-center justify-between mb-6">
        <button
          id="back-to-catalog-btn"
          onClick={() => {
            //soundFx.playWoodClick(600);
            onBack();
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 text-xs sm:text-sm font-semibold transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Crafts Catalog</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800 text-xs transition flex items-center gap-1.5"
            title="Copy link"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">{isCopied ? 'Link Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Split-screen Layout: Left Gallery / Right Glassy Info Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">

        {/* Left Side: Interactive Gallery (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">

          {/* Main Large Image Container */}
          <div className="glass-panel-warm rounded-3xl overflow-hidden aspect-4/3 sm:aspect-square relative border border-amber-900/40 shadow-2xl group">
            <img
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />

            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-black/20 pointer-events-none" />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500 text-stone-950 font-bold text-xs shadow-lg">
                100% Solid Ceylon Timber
              </span>
              {product.customizable && (
                <span className="px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 text-xs font-semibold backdrop-blur-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Custom Engraving Available
                </span>
              )}
            </div>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    //soundFx.playWoodClick(700);
                    setSelectedImageIdx(idx);
                  }}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer flex-shrink-0 ${selectedImageIdx === idx
                      ? 'border-amber-400 scale-105 shadow-lg shadow-amber-950/80'
                      : 'border-white/10 opacity-70 hover:opacity-100'
                    }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.title} view ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Quick Specs Highlight Box */}
          <div className="glass-card rounded-2xl p-4 grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 text-stone-300">
              <TreePine className="w-4 h-4 text-amber-400" />
              <div>
                <p className="text-[10px] text-stone-500 uppercase">Wood Origin</p>
                <p className="font-semibold text-amber-200">{product.woodType}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-stone-300">
              <Ruler className="w-4 h-4 text-amber-400" />
              <div>
                <p className="text-[10px] text-stone-500 uppercase">Dimensions</p>
                <p className="font-semibold text-white">{product.dimensions}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-stone-300">
              <Weight className="w-4 h-4 text-amber-400" />
              <div>
                <p className="text-[10px] text-stone-500 uppercase">Weight</p>
                <p className="font-semibold text-white">{product.weight}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-stone-300">
              <Layers className="w-4 h-4 text-amber-400" />
              <div>
                <p className="text-[10px] text-stone-500 uppercase">Finish</p>
                <p className="font-semibold text-white truncate max-w-[130px]">{product.finish}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Product Details & Glossy Action Center (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">

          <div className="glass-panel-warm rounded-3xl p-6 sm:p-8 border border-amber-900/40 shadow-2xl space-y-6">

            {/* Header info */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-950/60 px-3 py-1 rounded-full border border-amber-800/40">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5 bg-stone-900/80 px-2.5 py-1 rounded-xl border border-amber-800/30 text-xs">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-amber-200">{product.rating}</span>
                  <span className="text-stone-400">({product.reviewsCount} Sri Lankan Customer Reviews)</span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
                {product.title}
              </h1>

              {product.sinhalaTitle && (
                <p className="text-base sm:text-lg text-amber-300/80 font-sinhala font-semibold mt-1">
                  {product.sinhalaTitle}
                </p>
              )}
            </div>

            {/* Price section */}
            <div className="flex items-baseline gap-4 p-4 rounded-2xl bg-black/40 border border-amber-900/30">
              <div>
                <p className="text-[10px] text-stone-400 uppercase font-semibold">Special Price</p>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-black text-amber-300">
                    {currency.symbol} {displayPrice}
                  </span>
                  {displayOriginalPrice && (
                    <span className="text-base text-stone-500 line-through">
                      {currency.symbol} {displayOriginalPrice}
                    </span>
                  )}
                </div>
              </div>

              <div className="ml-auto text-right">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">
                  ● In Stock (Moratuwa Workshop)
                </span>
                <p className="text-[10px] text-stone-400 mt-1">Cash on Delivery Available 🇱🇰</p>
              </div>
            </div>

            {/* Description tabs */}
            <div>
              <div className="flex items-center gap-2 border-b border-amber-900/30 pb-2 mb-3">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`text-xs sm:text-sm font-semibold pb-1 border-b-2 transition ${activeTab === 'details'
                      ? 'text-amber-300 border-amber-400'
                      : 'text-stone-400 border-transparent hover:text-stone-200'
                    }`}
                >
                  Overview & Crafting
                </button>
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`text-xs sm:text-sm font-semibold pb-1 border-b-2 transition ${activeTab === 'specs'
                      ? 'text-amber-300 border-amber-400'
                      : 'text-stone-400 border-transparent hover:text-stone-200'
                    }`}
                >
                  Wood Specifications
                </button>
                <button
                  onClick={() => setActiveTab('care')}
                  className={`text-xs sm:text-sm font-semibold pb-1 border-b-2 transition ${activeTab === 'care'
                      ? 'text-amber-300 border-amber-400'
                      : 'text-stone-400 border-transparent hover:text-stone-200'
                    }`}
                >
                  Care & Maintenance
                </button>
              </div>

              {activeTab === 'details' && (
                <p className="text-sm text-stone-300 leading-relaxed">
                  {product.description}
                </p>
              )}

              {activeTab === 'specs' && (
                <div className="text-xs space-y-2 text-stone-300">
                  <p><strong>Primary Timber:</strong> {product.woodType}</p>
                  <p><strong>Craft Process:</strong> Hand carved, machine seasoned, polished with organic oils.</p>
                  <p><strong>Dimensions & Weight:</strong> {product.dimensions} | {product.weight}</p>
                  <p><strong>Surface Coating:</strong> {product.finish}</p>
                </div>
              )}

              {activeTab === 'care' && (
                <div className="text-xs space-y-2 text-stone-300">
                  <p>• Keep away from prolonged direct heavy rain or submerged standing water.</p>
                  <p>• Clean with a soft dry microfiber cloth.</p>
                  <p>• Apply a drop of coconut or mineral oil once a year to keep the timber grain lustrous and rich.</p>
                </div>
              )}
            </div>

            {/* Custom Engraving Live Input Area */}
            {product.customizable && (
              <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-600/30 space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="custom-engraving-input" className="text-xs font-bold text-amber-200 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Personalized Name / Laser Text (Optional):</span>
                  </label>
                  <span className="text-[10px] text-amber-400/80">English or සිංහල</span>
                </div>
                <input
                  id="custom-engraving-input"
                  type="text"
                  value={customEngraving}
                  onChange={(e) => setCustomEngraving(e.target.value)}
                  placeholder="e.g., Dilshan & Nimasha / WP CAB-4492 / Best Dad Ever"
                  className="w-full bg-stone-900/90 text-sm text-white placeholder-stone-500 rounded-xl px-3.5 py-2.5 border border-amber-700/50 focus:outline-none focus:border-amber-400"
                />
                <p className="text-[10px] text-stone-400">
                  {product.customizationPrompt || 'This text will be laser engraved onto the wood piece and included in your WhatsApp order.'}
                </p>
              </div>
            )}

            {/* Quantity Selector & Order Buttons */}
            <div className="space-y-3 pt-2">

              <div className="flex flex-wrap items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center rounded-2xl bg-stone-900/90 border border-amber-800/40 p-1.5">
                  <button
                    onClick={() => {
                      //soundFx.playWoodClick(700);
                      setQuantity((q) => Math.max(1, q - 1));
                    }}
                    className="w-9 h-9 rounded-xl bg-stone-800 text-stone-300 hover:text-white flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-sm font-bold text-amber-200">
                    {quantity}
                  </span>
                  <button
                    onClick={() => {
                      //soundFx.playWoodClick(850);
                      setQuantity((q) => Math.min(50, q + 1));
                    }}
                    className="w-9 h-9 rounded-xl bg-stone-800 text-stone-300 hover:text-white flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag Button */}
                <button
                  id="product-detail-add-bag"
                  onClick={handleAddToCart}
                  className="flex-1 py-3 px-5 rounded-2xl bg-stone-900 hover:bg-stone-800 text-amber-200 font-bold text-sm border border-amber-600/40 flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400 animate-bounce" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>
              </div>

              {/* Glowing WhatsApp Order Button (CRITICAL REQUIREMENT) */}
              <button
                id="product-detail-whatsapp-order"
                onClick={handleOrderWhatsApp}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-extrabold text-base tracking-wide shadow-2xl shadow-emerald-950/80 border border-emerald-400/50 flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-white animate-pulse" />
                <span>Order via WhatsApp (+94 71 881 7406)</span>
              </button>
            </div>

            {/* Island-wide Delivery & Trust Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-amber-900/30 text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-400" />
                <span>Island-wide 2-3 Days Courier</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Craft Quality Guarantee</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Section: Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-amber-900/30">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-white">You May Also Love</h3>
              <p className="text-xs text-stone-400">Handcrafted pieces from the same collection</p>
            </div>
            <button
              onClick={onBack}
              className="text-xs text-amber-300 font-semibold hover:underline"
            >
              View Full Catalog →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard
                key={relProduct.id}
                product={relProduct}
                currency={currency}
                onViewDetails={(p) => {
                  onSelectProduct(p);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
};
