import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  MessageCircle,
  Truck,
  MapPin,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, CurrencyConfig } from '../types';
import { getCartWhatsAppUrl, WHATSAPP_PHONE } from '../utils/whatsapp';
//import { soundFx } from '../utils/sound';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyConfig;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [deliveryCity, setDeliveryCity] = useState('');
  const [customerNote, setCustomerNote] = useState('');

  const subtotalLKR = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const displaySubtotal = Math.round(subtotalLKR * currency.rate).toLocaleString();

  const handleCheckoutWhatsApp = () => {
    if (items.length === 0) return;
    //soundFx.playChime();

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4A373', '#8B5A2B', '#22C55E']
    });

    const url = getCartWhatsAppUrl(items, customerNote, deliveryCity);
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              //soundFx.playWoodClick(600);
              onClose();
            }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          />

          {/* Slide-out Panel */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="w-screen max-w-md glass-panel-warm border-l border-amber-900/40 shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-amber-900/40 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-950/80 border border-amber-700/40 text-amber-300">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Your Craft Bag</h3>
                    <p className="text-xs text-amber-300/80">{items.length} unique handcrafted items</p>
                  </div>
                </div>

                <button
                  id="close-cart-drawer"
                  onClick={() => {
                    //soundFx.playWoodClick(600);
                    onClose();
                  }}
                  className="p-2 rounded-xl bg-stone-900/80 text-stone-400 hover:text-white border border-stone-800 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <div className="w-16 h-16 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center mx-auto text-stone-500">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <h4 className="text-base font-bold text-white">Your craft bag is empty</h4>
                    <p className="text-xs text-stone-400 max-w-xs mx-auto">
                      Explore our handcrafted Sri Lankan wooden decor, toys, and personalized keychains to add items!
                    </p>
                  </div>
                ) : (
                  items.map((item) => {
                    const itemDisplayPrice = Math.round(
                      item.product.price * item.quantity * currency.rate
                    ).toLocaleString();

                    return (
                      <div
                        key={item.product.id}
                        className="glass-card rounded-2xl p-3.5 flex gap-3 border border-amber-900/30 items-start"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-xl object-cover border border-amber-900/40"
                        />

                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-xs font-bold text-white line-clamp-1">
                              {item.product.title}
                            </h4>
                            <button
                              onClick={() => {
                                //soundFx.playWoodClick(500);
                                onRemoveItem(item.product.id);
                              }}
                              className="text-stone-500 hover:text-red-400 transition p-1"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <p className="text-[10px] text-amber-300/70">
                            Wood: {item.product.woodType.split(' ')[0]}
                          </p>

                          {item.customEngraving && (
                            <p className="text-[10px] text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/30 truncate">
                              Engraving: "{item.customEngraving}"
                            </p>
                          )}

                          <div className="flex items-center justify-between pt-1">
                            {/* Quantity buttons */}
                            <div className="flex items-center rounded-lg bg-stone-900 border border-stone-800 p-0.5">
                              <button
                                onClick={() =>
                                  onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))
                                }
                                className="w-5 h-5 text-stone-300 hover:text-white flex items-center justify-center text-xs"
                              >
                                -
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-amber-200">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  onUpdateQuantity(item.product.id, item.quantity + 1)
                                }
                                className="w-5 h-5 text-stone-300 hover:text-white flex items-center justify-center text-xs"
                              >
                                +
                              </button>
                            </div>

                            <span className="text-xs font-bold text-amber-300">
                              {currency.symbol} {itemDisplayPrice}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}

                {/* Delivery City & Notes in Cart */}
                {items.length > 0 && (
                  <div className="pt-2 space-y-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-stone-300 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-amber-400" />
                        <span>Delivery City / Town in Sri Lanka:</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Colombo, Kandy, Galle, Gampaha..."
                        value={deliveryCity}
                        onChange={(e) => setDeliveryCity(e.target.value)}
                        className="w-full bg-stone-900/90 text-xs text-white placeholder-stone-500 rounded-xl px-3 py-2 border border-amber-900/40 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-stone-300">
                        Special Instructions / Gift Wrapping:
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Birthday gift note, Urgent delivery..."
                        value={customerNote}
                        onChange={(e) => setCustomerNote(e.target.value)}
                        className="w-full bg-stone-900/90 text-xs text-white placeholder-stone-500 rounded-xl px-3 py-2 border border-amber-900/40 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Checkout Summary */}
              {items.length > 0 && (
                <div className="p-6 border-t border-amber-900/40 space-y-4 bg-stone-950/80">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-stone-400">
                      <span>Subtotal ({items.length} items):</span>
                      <span className="text-white font-semibold">
                        {currency.symbol} {displaySubtotal}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>Estimated Islandwide Delivery:</span>
                      <span className="text-emerald-400 font-semibold">LKR 350 - 450 (COD)</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-stone-800">
                      <span>Estimated Total:</span>
                      <span className="text-amber-300 text-base">
                        {currency.symbol} {displaySubtotal}
                      </span>
                    </div>
                  </div>

                  <button
                    id="cart-checkout-whatsapp"
                    onClick={handleCheckoutWhatsApp}
                    className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-xl shadow-emerald-950/70 border border-emerald-400/40 flex items-center justify-center gap-2 transition hover:scale-[1.01] cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Checkout via WhatsApp (+94 71 881 7406)</span>
                  </button>

                  <p className="text-[10px] text-center text-stone-400 flex items-center justify-center gap-1">
                    <Truck className="w-3 h-3 text-emerald-400" />
                    <span>Cash on Delivery (COD) & Bank Transfer available</span>
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
