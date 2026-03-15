import React from 'react';
import { motion } from 'framer-motion';

const features = [
  { icon: '🌿', label: '100% Natural', desc: 'No synthetic inputs ever' },
  { icon: '🚜', label: 'Direct From Farmers', desc: 'Farm-fresh sourcing' },
  { icon: '🥗', label: 'Nutrition Packed', desc: 'Dense micronutrients' },
  { icon: '🚫', label: 'No Preservatives', desc: 'Clean label always' },
  { icon: '🇮🇳', label: 'Made in India', desc: 'Proudly Indian brand' },
];

export default function FeatureStrip() {
  return (
    <section className="bg-primary py-6 md:py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center md:justify-between gap-4 md:gap-0">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              className="flex items-center gap-3 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <span className="text-2xl">{f.icon}</span>
              <div>
                <p className="font-heading font-semibold text-sm text-white">{f.label}</p>
                <p className="text-white/60 text-xs">{f.desc}</p>
              </div>
              {i < features.length - 1 && (
                <div className="hidden md:block w-px h-10 bg-white/20 ml-4" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
