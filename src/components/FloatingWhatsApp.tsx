import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Sparkles, PhoneCall } from 'lucide-react';
import { WHATSAPP_PHONE, WHATSAPP_DISPLAY } from '../utils/whatsapp';
//import { soundFx } from '../utils/sound';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const quickReplies = [
    '🪵 I want to order a custom wooden craft',
    '🔑 How much for custom name keychains?',
    '🚚 Do you offer Islandwide Cash on Delivery?'
  ];

  const handleSend = (text: string) => {
    //soundFx.playChime();
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            className="mb-4 w-80 sm:w-96 glass-panel-warm rounded-3xl p-5 border border-emerald-500/30 shadow-2xl space-y-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-emerald-900/30 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold shadow-md">
                  🪵
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Woodlanthaya Craft Hub</h4>
                  <p className="text-[10px] text-emerald-400 font-medium">● Online • Sri Lanka Artisans</p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-stone-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-stone-200">
              Ayubowan! How can we assist you with handcrafted wooden decor, toys, or custom laser engravings today?
            </p>

            {/* Quick replies */}
            <div className="space-y-1.5">
              {quickReplies.map((reply, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(reply)}
                  className="w-full text-left text-xs bg-stone-900/90 hover:bg-emerald-950/50 text-stone-300 hover:text-emerald-300 p-2.5 rounded-xl border border-stone-800 hover:border-emerald-700/50 transition cursor-pointer flex items-center justify-between"
                >
                  <span className="truncate">{reply}</span>
                  <span className="text-[10px] text-emerald-400 ml-1">→</span>
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && customMsg.trim()) {
                    handleSend(customMsg);
                  }
                }}
                placeholder="Type your WhatsApp message..."
                className="flex-1 bg-stone-900 text-xs text-white rounded-xl px-3 py-2 border border-amber-900/40 focus:outline-none focus:border-emerald-400"
              />
              <button
                onClick={() => {
                  if (customMsg.trim()) handleSend(customMsg);
                }}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Trigger Button */}
      <motion.button
        id="floating-whatsapp-trigger"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          //soundFx.playWoodClick(800);
          setIsOpen(!isOpen);
        }}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white shadow-2xl shadow-emerald-950/90 flex items-center justify-center border-2 border-emerald-300/40 cursor-pointer relative group"
      >
        <MessageCircle className="w-7 h-7 fill-white" />

        {/* Pulsing ring */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-400"></span>
        </span>
      </motion.button>
    </div>
  );
};
