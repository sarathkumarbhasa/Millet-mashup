import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const benefits = [
  { icon: '🌾', title: 'High Dietary Fiber', desc: 'Keeps you full longer, improves gut health, and supports healthy digestion.' },
  { icon: '📉', title: 'Low Glycemic Index', desc: 'Releases glucose slowly, ideal for managing diabetes and preventing energy crashes.' },
  { icon: '💎', title: 'Rich in Minerals', desc: 'Packed with iron, calcium, magnesium, phosphorus, and potassium.' },
  { icon: '🌱', title: 'Naturally Gluten Free', desc: 'Safe for celiac patients and those with gluten sensitivity.' },
  { icon: '❤️', title: 'Heart Healthy', desc: 'Helps reduce bad cholesterol, supports cardiovascular health naturally.' },
  { icon: '🌍', title: 'Eco-Friendly Crop', desc: 'Requires 70% less water than rice or wheat. Good for farmers, good for the planet.' },
];

export default function WhyMillets() {
  return (
    <section className="py-20 md:py-28 bg-cream-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left: Illustration */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-hover">
              <img
                src="https://images.unsplash.com/photo-1574484284002-952d92456975?w=700&h=900&fit=crop&q=85"
                alt="Millets - Ancient Indian Superfoods"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />

              {/* Floating stat cards */}
              <motion.div
                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex gap-4"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                {[
                  { value: '40%', label: 'More Fiber than Rice' },
                  { value: '3×', label: 'More Iron than Wheat' },
                  { value: '2000+', label: 'Years of History' },
                ].map(stat => (
                  <div key={stat.label} className="flex-1 text-center">
                    <p className="text-xl font-black text-primary">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-tight">{stat.label}</p>
                  </div>
                ))}
              </motion.div>

              {/* Organic badge */}
              <motion.div
                className="absolute top-6 right-6 w-20 h-20 bg-accent rounded-full flex flex-col items-center justify-center shadow-lg"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                <span className="text-2xl">🌾</span>
                <p className="text-xs font-bold text-gray-900 text-center leading-tight">100%<br/>Natural</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <div>
            <motion.p
              className="text-primary font-semibold text-sm tracking-widest uppercase mb-3"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              The Science of Millets
            </motion.p>
            <motion.h2
              className="section-title mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Why Choose <br />
              <span className="text-primary">Millets?</span>
            </motion.h2>
            <motion.p
              className="text-gray-500 text-base mb-8 max-w-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              For thousands of years, millets were the cornerstone of Indian nutrition. Modern science is now rediscovering what our ancestors always knew — millets are a powerhouse of nutrition that support long-term health.
            </motion.p>

            <div className="space-y-5">
              {benefits.map((b, i) => (
                <motion.div
                  key={b.title}
                  className="flex gap-4 group"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <div className="w-11 h-11 shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center text-xl group-hover:bg-primary/20 transition-colors">
                    {b.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-gray-900">{b.title}</h3>
                    <p className="text-gray-500 text-sm mt-0.5">{b.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
                Shop Millet Products
                <CheckCircle size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
