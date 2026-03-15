import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Heart } from 'lucide-react';

export default function OurStory() {
  return (
    <section className="py-20 md:py-28 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left: Content */}
          <div>
            <motion.div
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Leaf size={14} />
              Our Mission
            </motion.div>

            <motion.h2
              className="section-title mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              From Indian Farms<br />
              <span className="text-primary">to Your Kitchen</span>
            </motion.h2>

            <div className="space-y-5 text-gray-600">
              {[
                "We started Millet Mashup with one simple belief: the grains that sustained Indian civilization for millennia deserve a place on every modern table. India's ancient wisdom about millets had been forgotten, replaced by refined wheat and polished rice.",
                "Our founders spent two years traveling across Rajasthan, Karnataka, Tamil Nadu, and Telangana, partnering with small-scale millet farmers who were struggling to find markets for their sustainable crops.",
                "Today, we work directly with 200+ certified farmers, ensuring fair prices for them and farm-fresh nutrition for you. Every product is crafted without preservatives, artificial colors, or shortcuts.",
              ].map((text, i) => (
                <motion.p
                  key={i}
                  className="leading-relaxed"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.2 }}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <motion.div
              className="flex flex-wrap gap-8 mt-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              {[
                { value: '200+', label: 'Partner Farmers' },
                { value: '50K+', label: 'Happy Families' },
                { value: '30+', label: 'Products' },
                { value: '6', label: 'States Sourced From' },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-black text-primary font-heading">{stat.value}</p>
                  <p className="text-gray-500 text-sm mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="mt-10 flex gap-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <Link to="/about" className="btn-primary flex items-center gap-2">
                Our Full Story <ArrowRight size={16} />
              </Link>
              <Link to="/shop" className="btn-secondary flex items-center gap-2">
                Shop Now
              </Link>
            </motion.div>
          </div>

          {/* Right: Images collage */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden aspect-square shadow-card">
                  <img
                    src="https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=400&h=400&fit=crop"
                    alt="Indian Farm"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden aspect-video shadow-card">
                  <img
                    src="https://images.unsplash.com/photo-1595855759920-86582396756a?w=400&h=250&fit=crop"
                    alt="Farmer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-3xl overflow-hidden aspect-video shadow-card">
                  <img
                    src="https://images.unsplash.com/photo-1526470498-9ae73c665de8?w=400&h=250&fit=crop"
                    alt="Millet Processing"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden aspect-square shadow-card">
                  <img
                    src="https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400&h=400&fit=crop"
                    alt="Healthy Food"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-hover p-4 flex items-center gap-3"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring' }}
            >
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                <Heart size={20} className="text-red-500 fill-red-500" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">Made with Love</p>
                <p className="text-gray-400 text-xs">By Indian farmers</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
