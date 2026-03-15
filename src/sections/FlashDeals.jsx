import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Timer, Flame } from 'lucide-react';
import { products, flashDeals } from '../data/mockData';
import { getProductImageUrl } from '../utils/images';
import { useCart } from '../context/CartContext';

function useCountdown(targetMs) {
  const [timeLeft, setTimeLeft] = useState(targetMs);
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => Math.max(0, prev - 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = Math.floor(timeLeft / 3600000);
  const mins = Math.floor((timeLeft % 3600000) / 60000);
  const secs = Math.floor((timeLeft % 60000) / 1000);
  return { hours, mins, secs };
}

function CountdownBox({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        className="bg-primary text-white w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl font-heading"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        {String(value).padStart(2, '0')}
      </motion.div>
      <span className="text-xs text-gray-500 mt-1 font-medium">{label}</span>
    </div>
  );
}

export default function FlashDeals() {
  const { addToCart } = useCart();
  const { hours, mins, secs } = useCountdown(6 * 3600000 + 23 * 60000 + 45000);

  const deals = flashDeals.map(deal => {
    const product = products.find(p => p.id === deal.productId);
    const finalPrice = Math.round(product.salePrice * (1 - deal.extraDiscount / 100));
    return { ...product, flashDiscount: deal.extraDiscount, flashPrice: finalPrice, stockLeft: deal.stockLeft, totalStock: deal.totalStock };
  });

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(47,111,78,0.3),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(242,201,76,0.15),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Flame size={20} className="text-orange-400" />
              <span className="text-orange-400 font-semibold text-sm tracking-widest uppercase">Limited Time Only</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black font-heading text-white leading-tight">
              Flash <span className="text-accent">Deals</span> ⚡
            </h2>
            <p className="text-white/60 mt-2">Unbeatable prices, limited stock. Don't miss out!</p>
          </div>

          {/* Countdown */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Timer size={16} className="text-white/60" />
              <span className="text-white/60 text-sm">Ends in:</span>
            </div>
            <div className="flex items-center gap-3">
              <CountdownBox value={hours} label="HRS" />
              <span className="text-white font-black text-2xl -mt-4">:</span>
              <CountdownBox value={mins} label="MIN" />
              <span className="text-white font-black text-2xl -mt-4">:</span>
              <CountdownBox value={secs} label="SEC" />
            </div>
          </div>
        </div>

        {/* Deals grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {deals.map((deal, i) => (
            <motion.div
              key={deal.id}
              className="bg-white/8 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm group hover:bg-white/15 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={getProductImageUrl(deal.id, deal.category)}
                  alt={deal.name}
                  className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-red-500 text-white font-black text-sm px-3 py-1.5 rounded-full shadow-lg">
                  -{deal.flashDiscount}% EXTRA
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-heading font-semibold text-white text-sm leading-tight line-clamp-2">{deal.name}</h3>

                {/* Price */}
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-accent font-black text-xl">₹{deal.flashPrice}</span>
                  <span className="text-white/40 text-sm line-through">₹{deal.originalPrice}</span>
                </div>

                {/* Stock bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-white/60 mb-1">
                    <span>Stock remaining</span>
                    <span className={deal.stockLeft <= 10 ? 'text-red-400 font-bold' : 'text-white/60'}>{deal.stockLeft} left</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: deal.stockLeft <= 10 ? '#ef4444' : '#F2C94C',
                        width: `${(deal.stockLeft / deal.totalStock) * 100}%`
                      }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(deal.stockLeft / deal.totalStock) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.5, duration: 0.8 }}
                    />
                  </div>
                </div>

                <button
                  onClick={() => addToCart({ ...deal, salePrice: deal.flashPrice })}
                  className="w-full mt-4 bg-accent text-gray-900 font-bold py-2.5 rounded-2xl text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={14} />
                  Grab Deal
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
