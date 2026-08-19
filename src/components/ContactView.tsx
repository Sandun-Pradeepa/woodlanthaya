import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Clock,
  Sparkles,
  CheckCircle,
  HelpCircle,
  Building
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WHATSAPP_PHONE, WHATSAPP_DISPLAY, getCustomInquiryWhatsAppUrl } from '../utils/whatsapp';
//import { soundFx } from '../utils/sound';

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Home Decor',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [sendingMethod, setSendingMethod] = useState<'whatsapp' | 'email'>('whatsapp');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    //soundFx.playChime();

    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#D4A373', '#8B5A2B', '#22C55E']
    });

    if (sendingMethod === 'whatsapp') {
      const details = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`;
      const url = getCustomInquiryWhatsAppUrl(`Inquiry - ${formData.category}`, details);
      window.open(url, '_blank');
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', category: 'Home Decor', message: '' });
    }, 4000);
  };

  const quickInquiries = [
    { title: 'Custom Name Board', text: 'I would like to order a custom laser-carved wooden name board for my home.' },
    { title: 'Bulk Keychains (Corporate)', text: 'I am looking for bulk custom engraved wooden keychains for an event.' },
    { title: 'Wholesale / Reseller', text: 'I want to inquire about wholesale dealership and pricing for Woodlanthaya crafts.' },
    { title: 'Bespoke Furniture / Shelves', text: 'I have a custom architectural wall shelf design I want built in teak.' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12"
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/70 border border-amber-600/40 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <Mail className="w-3.5 h-3.5 text-amber-400" />
          <span>We'd Love to Hear From You</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Get in Touch with <span className="text-amber-400">Woodlanthaya</span>
        </h1>
        <p className="text-stone-300 text-sm sm:text-base font-sinhala">
          ඔබට අවශ්‍ය ඕනෑම දැව නිර්මාණයක් පිළිබඳව අප හා සම්බන්ධ වන්න
        </p>
      </div>

      {/* Main Grid: Form + Contact Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Side: Modern Glassy Contact Form (7 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 glass-panel-warm rounded-3xl p-6 sm:p-10 border border-amber-900/40 shadow-2xl relative"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Send Us a Direct Inquiry</h2>
              <p className="text-xs text-stone-400">We respond in under 15 minutes on WhatsApp</p>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-400">
              <MessageCircle className="w-5 h-5" />
            </div>
          </div>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-12 text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Inquiry Sent Successfully!</h3>
              <p className="text-xs text-stone-300 max-w-sm mx-auto">
                Thank you! We have opened WhatsApp with your custom inquiry details. Our artisan coordinator will assist you right away.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-300">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kasun Perera"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-stone-900/90 text-sm text-white placeholder-stone-500 rounded-xl px-3.5 py-2.5 border border-amber-900/40 focus:outline-none focus:border-amber-400 transition"
                  />
                </div>

                {/* Phone / WhatsApp */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-300">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 077 123 4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-stone-900/90 text-sm text-white placeholder-stone-500 rounded-xl px-3.5 py-2.5 border border-amber-900/40 focus:outline-none focus:border-amber-400 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-300">Email Address (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g. kasun@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-stone-900/90 text-sm text-white placeholder-stone-500 rounded-xl px-3.5 py-2.5 border border-amber-900/40 focus:outline-none focus:border-amber-400 transition"
                  />
                </div>

                {/* Category Selection */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-stone-300">Craft Interest</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-stone-900/90 text-sm text-white rounded-xl px-3.5 py-2.5 border border-amber-900/40 focus:outline-none focus:border-amber-400 transition cursor-pointer"
                  >
                    <option value="Personalized Keychains">Personalized Keychains</option>
                    <option value="Home Decor & Shelves">Home Decor & Shelves</option>
                    <option value="Wooden Toys">Wooden Toys & Sensory</option>
                    <option value="Custom Laser Engraved Gift">Custom Laser Engraved Gift</option>
                    <option value="Carved Wall Art / Masks">Carved Wall Art / Masks</option>
                    <option value="Wholesale Inquiry">Wholesale / Bulk Inquiry</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-300">Your Requirements / Dimensions / Text *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your design idea, required dimensions, custom name in Sinhala or English..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-stone-900/90 text-sm text-white placeholder-stone-500 rounded-xl p-3.5 border border-amber-900/40 focus:outline-none focus:border-amber-400 transition"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2">
                <button
                  type="submit"
                  id="contact-form-submit-whatsapp"
                  onClick={() => setSendingMethod('whatsapp')}
                  className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold text-sm shadow-xl shadow-emerald-950/70 border border-emerald-400/40 flex items-center justify-center gap-2 transition cursor-pointer hover:scale-[1.01]"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Send via WhatsApp (+94 71 881 7406)</span>
                </button>
              </div>
            </form>
          )}

          {/* Quick Preset Buttons */}
          <div className="mt-8 pt-6 border-t border-amber-900/30">
            <p className="text-xs font-semibold text-stone-400 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Or click a quick preset to chat immediately:</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {quickInquiries.map((qi, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    //soundFx.playWoodClick(700);
                    const url = getCustomInquiryWhatsAppUrl(qi.title, qi.text);
                    window.open(url, '_blank');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-stone-900/90 hover:bg-amber-950/60 text-stone-300 hover:text-amber-200 border border-stone-800 hover:border-amber-700/50 text-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <span>💬</span>
                  <span>{qi.title}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Contact Details & Map (5 Cols) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          {/* Contact Details Card */}
          <div className="glass-panel-warm rounded-3xl p-6 sm:p-8 border border-amber-900/40 shadow-2xl space-y-6">
            <h3 className="text-xl font-bold text-white">Workshop & Studio Contact</h3>

            <div className="space-y-4 text-sm">
              {/* WhatsApp / Phone */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-600/40 text-emerald-400 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-stone-400 font-semibold uppercase">Direct WhatsApp & Hotline</p>
                  <a
                    href={`https://wa.me/${WHATSAPP_PHONE}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-amber-300 hover:text-white transition"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                  <p className="text-xs text-stone-400">Available 8:00 AM – 9:00 PM Daily</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-amber-950/80 border border-amber-600/40 text-amber-400 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-stone-400 font-semibold uppercase">Email Support</p>
                  <a
                    href="mailto:info@woodlanthaya.lk"
                    className="text-sm font-semibold text-white hover:text-amber-300 transition"
                  >
                    info@woodlanthaya.lk
                  </a>
                  <p className="text-xs text-stone-400">Quotes and design blueprints</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-amber-950/80 border border-amber-600/40 text-amber-300 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-stone-400 font-semibold uppercase">Artisan Studio & Workshop</p>
                  <p className="text-sm font-semibold text-white">
                    Woodlanthaya Craft Hub, Moratuwa / Colombo, Sri Lanka
                  </p>
                  <p className="text-xs text-stone-400">Deliveries dispatched island-wide daily</p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-400 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-stone-400 font-semibold uppercase">Working Hours</p>
                  <p className="text-xs text-stone-300">Monday – Saturday: 8:30 AM – 6:30 PM</p>
                  <p className="text-xs text-stone-300">Sunday: 9:00 AM – 2:00 PM (WhatsApp Open 24/7)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Embed with Glass Borders */}
          <div className="glass-panel rounded-3xl p-3 border border-amber-900/30 overflow-hidden shadow-2xl">
            <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-stone-900">
              <iframe
                title="Woodlanthaya Moratuwa Sri Lanka Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.854877397753!2d79.88204687586884!3d6.787474493209597!2m3!1f0!2f0!3f0!3m2!1i1024!2f768!4f13.1!3m3!1m2!1s0x3ae2451000000001%3A0x6b44a4b41b12b5e2!2sMoratuwa%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(95%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-stone-950/85 backdrop-blur-md py-1.5 px-3 rounded-xl border border-white/10 text-[11px] flex items-center justify-between text-amber-200">
                <span>📍 Moratuwa Artisan Zone, Western Province</span>
                <span className="text-emerald-400 font-bold">Island-wide COD</span>
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </motion.div>
  );
};
