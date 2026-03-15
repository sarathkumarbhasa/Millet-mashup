import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, X, Star, ShoppingCart, Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, bestSellerIds } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { getProductImageUrl } from '../utils/images';

function QuickViewModal({ product, onClose }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [qty, setQty] = useState(1);
  if (!product) return null;
  const imgUrl = getProductImageUrl(product.id, product.category);
  const wishlisted = isWishlisted(product.id);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25 }}
          onClick={e => e.stopPropagation()}
        >
          <div className="flex flex-col md:flex-row">
            {/* Image */}
            <div className="relative md:w-2/5 aspect-square bg-gradient-to-br from-green-50 to-cream">
              <img src={imgUrl} alt={product.name} className="w-full h-full object-cover" />
              {product.discount > 0 && (
                <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2.5 py-1.5 rounded-full">
                  -{product.discount}% OFF
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-1">
                  <p className="text-xs text-gray-400 font-medium capitalize">{product.category}</p>
                  <button onClick={onClose} className="text-gray-300 hover:text-gray-500 transition-colors">
                    <X size={20} />
                  </button>
                </div>
                <h2 className="font-heading font-bold text-gray-900 text-xl leading-tight mt-1">{product.name}</h2>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'text-accent fill-accent' : 'text-gray-200 fill-gray-200'} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">{product.rating} ({product.reviewCount} reviews)</span>
                </div>

                <div className="flex items-baseline gap-3 mt-4">
                  <span className="text-3xl font-black text-primary">₹{product.salePrice}</span>
                  <span className="text-gray-400 text-lg line-through">₹{product.originalPrice}</span>
                  <span className="bg-red-50 text-red-500 text-sm font-semibold px-2 py-0.5 rounded-full">
                    Save ₹{product.originalPrice - product.salePrice}
                  </span>
                </div>

                <p className="text-gray-500 text-sm mt-4 leading-relaxed">{product.description}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {product.benefits.map(b => (
                    <span key={b} className="bg-primary/8 text-primary text-xs font-medium px-3 py-1 rounded-full">{b}</span>
                  ))}
                </div>

                <p className="text-xs text-gray-400 mt-3">Net weight: <span className="font-semibold text-gray-600">{product.weight}</span></p>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                    <button onClick={() => setQty(q => Math.max(1, q-1))} className="px-4 py-2.5 text-gray-700 hover:bg-gray-50 font-bold transition-colors">−</button>
                    <span className="px-4 font-semibold text-gray-900">{qty}</span>
                    <button onClick={() => setQty(q => q+1)} className="px-4 py-2.5 text-gray-700 hover:bg-gray-50 font-bold transition-colors">+</button>
                  </div>
                  <motion.button
                    className="flex-1 btn-primary flex items-center justify-center gap-2"
                    onClick={() => { addToCart(product, qty); onClose(); }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <ShoppingCart size={16} />
                    Add to Cart
                  </motion.button>
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition-all ${
                      wishlisted ? 'bg-red-500 border-red-500 text-white' : 'border-gray-200 text-gray-400 hover:border-red-400 hover:text-red-400'
                    }`}
                  >
                    <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="flex items-center justify-center gap-1 text-sm text-primary font-semibold hover:underline"
                >
                  View Full Product Page <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function BestSellers() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const bestSellers = products.filter(p => bestSellerIds.includes(p.id));

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <motion.p
              className="text-primary font-semibold text-sm tracking-widest uppercase mb-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Community Loved
            </motion.p>
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Best Sellers 🔥
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/shop" className="btn-secondary flex items-center gap-2">
              View All Products <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {bestSellers.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {quickViewProduct && (
          <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
