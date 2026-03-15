import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Tag } from 'lucide-react';
import { combos } from '../data/mockData';
import { useCart } from '../context/CartContext';

const comboImages = [
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=300&h=200&fit=crop',
];

export default function CombosSection() {
  const { addToCart } = useCart();

  const handleAddCombo = (combo) => {
    addToCart({
      id: `combo-${combo.id}`,
      name: combo.name,
      category: 'combo',
      salePrice: combo.salePrice,
      originalPrice: combo.originalPrice,
      weight: '3 products bundle',
      discount: Math.round(((combo.originalPrice - combo.salePrice) / combo.originalPrice) * 100),
    });
  };

  return (
    <section className="py-20 md:py-28 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <motion.p
            className="text-primary font-semibold text-sm tracking-widest uppercase mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Bundle & Save
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Special <span className="text-primary">Combo Deals</span>
          </motion.h2>
          <motion.p
            className="section-subtitle mt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Save more when you buy together. Curated bundles for every health goal.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {combos.map((combo, i) => (
            <motion.div
              key={combo.id}
              className="card overflow-visible group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-t-3xl">
                <img
                  src={comboImages[i]}
                  alt={combo.name}
                  className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${combo.color}CC, transparent)` }} />

                {/* Savings badge */}
                <div className="absolute top-3 right-3 bg-accent text-gray-900 font-bold text-xs px-2.5 py-1.5 rounded-full shadow-md">
                  Save ₹{combo.savings}
                </div>

                {/* Badge */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-900 font-semibold text-xs px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
                  <Tag size={10} />
                  {combo.badge}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-heading font-bold text-gray-900 text-base">{combo.name}</h3>
                <p className="text-gray-500 text-xs mt-1.5 leading-relaxed">{combo.description}</p>

                {/* Products list */}
                <div className="mt-3 space-y-1">
                  {combo.products.map(p => (
                    <div key={p} className="flex items-center gap-2 text-xs text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {p}
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mt-4">
                  <span className="text-xl font-black text-primary">₹{combo.salePrice}</span>
                  <span className="text-gray-400 text-sm line-through">₹{combo.originalPrice}</span>
                </div>

                <button
                  onClick={() => handleAddCombo(combo)}
                  className="w-full mt-4 btn-primary flex items-center justify-center gap-2 text-sm"
                >
                  <ShoppingCart size={14} />
                  Add Bundle to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
