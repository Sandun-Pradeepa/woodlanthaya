import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquareQuote, CheckCircle, MapPin } from 'lucide-react';
import { ReviewItem } from '../types';

const reviews: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Dilhara Jayawardena',
    city: 'Colombo 07',
    rating: 5,
    date: '2 days ago',
    comment: 'The Royal Elephant wood sculpture is unbelievable! The teak wood grain is rich, silky, and the carving details are magnificent. Arrived safely packed with COD.',
    productTitle: 'Royal Elephant Wood Sculpture',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'rev-2',
    name: 'Sanjeewa Alwis',
    city: 'Kandy',
    rating: 5,
    date: '1 week ago',
    comment: 'Ordered custom engraved keychains for our wedding souvenir. The Sinhala lettering was crisp and clean, and the mahogany finish was so classy! Super fast WhatsApp replies.',
    productTitle: 'Personalized Name Keychains',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'rev-3',
    name: 'Rashmi Senanayake',
    city: 'Galle Fort',
    rating: 5,
    date: '2 weeks ago',
    comment: 'The Montessori rainbow stacker is 100% natural and feels so smooth. No chemical smell, pure organic wood finish. My 2-year-old loves playing with it every single day.',
    productTitle: 'Montessori Rainbow Stacker',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-800/40 text-amber-300 text-xs font-semibold uppercase">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>Sri Lankan Customer Testimonials</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white">Loved by 5,000+ Homes Across the Island</h2>
        <p className="text-xs sm:text-sm text-stone-400 font-sinhala">
          අපගේ සේවාදායකයින්ගේ සැබෑ අදහස් හා අත්දැකීම්
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev, idx) => (
          <motion.div
            key={rev.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15, duration: 0.5 }}
            className="glass-card rounded-2xl p-6 border border-amber-900/30 flex flex-col justify-between space-y-4 relative"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] text-stone-400">{rev.date}</span>
              </div>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed italic">
                "{rev.comment}"
              </p>
            </div>

            <div className="pt-3 border-t border-amber-900/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-amber-500/40"
                />
                <div>
                  <h4 className="text-xs font-bold text-white flex items-center gap-1">
                    <span>{rev.name}</span>
                    <CheckCircle className="w-3 h-3 text-emerald-400" title="Verified Buyer" />
                  </h4>
                  <p className="text-[10px] text-amber-400/80 flex items-center gap-0.5">
                    <MapPin className="w-2.5 h-2.5" />
                    <span>{rev.city}, Sri Lanka</span>
                  </p>
                </div>
              </div>

              <span className="text-[10px] text-stone-400 bg-stone-900 px-2 py-0.5 rounded border border-stone-800 truncate max-w-[100px]">
                {rev.productTitle}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
