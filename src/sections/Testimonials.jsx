import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { testimonials } from '../data/mockData';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const next = useCallback(() => setCurrent(c => (c + 1) % testimonials.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length), []);

  const t = testimonials[current];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <motion.p
            className="text-primary font-semibold text-sm tracking-widest uppercase mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Real Stories
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            What Our <span className="text-primary">Customers Say</span>
          </motion.h2>
          <p className="section-subtitle mt-4">50,000+ happy customers and counting 💚</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              className="bg-gradient-to-br from-green-50 to-cream rounded-3xl p-8 md:p-12 text-center relative"
              initial={{ opacity: 0, x: 50, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.97 }}
              transition={{ duration: 0.4 }}
            >
              {/* Quote icon */}
              <div className="absolute top-8 left-8 text-primary/10">
                <Quote size={60} fill="currentColor" />
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className={i < t.rating ? 'text-accent fill-accent' : 'text-gray-200 fill-gray-200'} />
                ))}
              </div>

              {/* Review text */}
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed font-medium relative z-10 italic">
                "{t.text}"
              </p>

              {/* Product tag */}
              <div className="mt-6 inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <span>Reviewed: {t.product}</span>
              </div>

              {/* Customer info */}
              <div className="mt-6 flex items-center justify-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20 shadow-soft">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-full h-full object-cover"
                    onError={e => {
                      e.target.src = `https://placehold.co/56x56/2F6F4E/FFF?text=${t.name[0]}`;
                    }}
                  />
                </div>
                <div className="text-left">
                  <p className="font-heading font-bold text-gray-900">{t.name}</p>
                  <p className="text-gray-400 text-sm">{t.location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full border-2 border-gray-200 text-gray-500 hover:border-primary hover:text-primary flex items-center justify-center transition-all">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === current ? 'w-6 h-2 bg-primary' : 'w-2 h-2 bg-gray-200 hover:bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border-2 border-gray-200 text-gray-500 hover:border-primary hover:text-primary flex items-center justify-center transition-all">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
