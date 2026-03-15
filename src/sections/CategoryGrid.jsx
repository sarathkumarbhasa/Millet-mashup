import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/mockData';
import { categoryImages } from '../utils/images';

export default function CategoryGrid() {
  return (
    <section className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            className="text-primary font-semibold text-sm tracking-widest uppercase mb-3"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Browse All
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            Explore Our{' '}
            <span className="text-primary relative">
              Millet Universe
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                <path d="M0 6 Q50 0 100 4 Q150 8 200 2" stroke="#F2C94C" strokeWidth="3" fill="none" strokeLinecap="round"/>
              </svg>
            </span>
          </motion.h2>
          <motion.p
            className="section-subtitle mt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Discover 8 categories of premium millet products crafted for modern Indian lifestyles
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
            >
              <Link
                to={`/shop?cat=${cat.id}`}
                className="group relative block rounded-3xl overflow-hidden aspect-[4/5] shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-2"
              >
                {/* Background image */}
                <img
                  src={categoryImages[cat.id]}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  onError={e => {
                    e.target.src = `https://placehold.co/400x500/2F6F4E/FFFDF7?text=${encodeURIComponent(cat.icon)}`;
                  }}
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/30 to-transparent group-hover:from-primary/90 group-hover:via-primary/20 transition-all duration-500" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <span className="text-3xl mb-2">{cat.icon}</span>
                  <h3 className="font-heading font-bold text-white text-base leading-tight">{cat.name}</h3>
                  <p className="text-white/70 text-xs mt-1 line-clamp-1 group-hover:text-white/90 transition-colors">
                    {cat.description}
                  </p>
                  <div className="flex items-center gap-1 mt-3 text-accent text-xs font-semibold opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Shop Now <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
