import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    headline: 'Millet Superfoods',
    headline2: 'for Modern India',
    tagline: 'Ancient grains. Modern nutrition. Delivered fresh from farm to your door.',
    ctaText: 'Shop Now',
    ctaLink: '/shop',
    bg: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1920&h=900&fit=crop&q=90',
    accent: '#F2C94C',
    tag: '100% Natural & Organic',
  },
  {
    id: 2,
    headline: 'Healthy Snacking',
    headline2: 'Reinvented',
    tagline: 'Crispy, nutritious millet snacks that the whole family will love. Zero guilt, all taste.',
    ctaText: 'Explore Snacks',
    ctaLink: '/shop?cat=snacks',
    bg: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=1920&h=900&fit=crop&q=90',
    accent: '#7FB77E',
    tag: 'Baked, Not Fried',
  },
  {
    id: 3,
    headline: 'Farm to Bowl',
    headline2: 'Pure Nutrition',
    tagline: 'Sourced directly from trusted Indian farmers. Stone-ground, cold-pressed, and full of life.',
    ctaText: 'Discover More',
    ctaLink: '/about',
    bg: 'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=1920&h=900&fit=crop&q=90',
    accent: '#2F6F4E',
    tag: 'Direct From Farmers',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => setCurrent(c => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  const slide = slides[current];

  return (
    <section className="relative w-full h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Background images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className="absolute inset-0"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          <img
            src={slide.bg}
            alt={slide.headline}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 via-gray-900/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              className="max-w-2xl"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
            >
              {/* Tag */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <Leaf size={14} className="text-accent" />
                {slide.tag}
              </motion.div>

              {/* Heading */}
              <h1 className="text-5xl md:text-7xl font-black font-heading text-white leading-none tracking-tight">
                {slide.headline}
                <br />
                <span style={{ color: slide.accent }}>{slide.headline2}</span>
              </h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-white/80 text-lg md:text-xl mt-6 max-w-lg leading-relaxed"
              >
                {slide.tagline}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.5 }}
                className="flex flex-wrap gap-4 mt-10"
              >
                <Link
                  to={slide.ctaLink}
                  className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold text-base hover:bg-primary-600 transition-all duration-300 hover:shadow-green hover:-translate-y-0.5 shadow-lg"
                >
                  {slide.ctaText}
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-full font-semibold text-base hover:bg-white/25 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Explore Millets
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex gap-8 mt-12"
              >
                {[
                  { value: '30+', label: 'Products' },
                  { value: '50K+', label: 'Happy Customers' },
                  { value: '100%', label: 'Natural' },
                ].map(stat => (
                  <div key={stat.label} className="text-white/90">
                    <p className="text-3xl font-black font-heading" style={{ color: slide.accent }}>{stat.value}</p>
                    <p className="text-sm text-white/70">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-8 left-6 md:left-[max(1.5rem,calc(50%-44rem))] z-20 flex items-center gap-4">
        <button
          onClick={prev}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white hover:bg-white/30 transition-all flex items-center justify-center"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrent(i); setIsAutoPlaying(false); setTimeout(() => setIsAutoPlaying(true), 5000); }}
              className={`transition-all duration-400 rounded-full ${
                i === current ? 'w-8 h-2 bg-accent' : 'w-2 h-2 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white hover:bg-white/30 transition-all flex items-center justify-center"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <p className="text-white/50 text-xs font-medium tracking-widest rotate-90 origin-center">SCROLL</p>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}
