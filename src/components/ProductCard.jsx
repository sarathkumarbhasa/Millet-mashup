import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getProductImageUrl } from '../utils/images';

const badgeVariants = {
  'Best Seller': 'badge-green',
  'New': 'badge bg-blue-500 text-white',
  'Top Rated': 'badge-gold',
  'Kids Favorite': 'badge bg-pink-500 text-white',
  'Trending': 'badge bg-purple-500 text-white',
  'Premium': 'badge bg-gray-800 text-white',
  'Fitness Pick': 'badge bg-orange-500 text-white',
  'Traditional': 'badge bg-amber-700 text-white',
  'Superfood': 'badge-green',
  'Fasting Friendly': 'badge bg-teal-500 text-white',
  "Diabetes Friendly": 'badge bg-teal-600 text-white',
  'Heritage Recipe': 'badge bg-amber-800 text-white',
  "Chef's Choice": 'badge bg-gray-700 text-white',
  'Gift Pack': 'badge bg-pink-600 text-white',
  'Instant': 'badge bg-blue-600 text-white',
  'Rare Variety': 'badge bg-violet-600 text-white',
  'Artisan Craft': 'badge bg-amber-600 text-white',
  'Pediatrician Pick': 'badge bg-teal-500 text-white',
  'Doctor Approved': 'badge bg-teal-600 text-white',
};

export default function ProductCard({ product, onQuickView }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [added, setAdded] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const imgUrl = getProductImageUrl(product.id, product.category);
  const badgeClass = product.badge ? (badgeVariants[product.badge] || 'badge-green') : '';

  return (
    <motion.div
      className="product-card card group relative cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      onClick={() => onQuickView && onQuickView(product)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-green-50 to-cream">
        <img
          src={imgUrl}
          alt={product.name}
          className="product-img w-full h-full object-cover"
          loading="lazy"
          onError={e => {
            e.target.src = `https://placehold.co/400x400/2F6F4E/FFFDF7?text=${encodeURIComponent(product.name.substring(0, 2))}`;
          }}
        />

        {/* Discount badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{product.discount}%
          </div>
        )}

        {/* Product badge */}
        {product.badge && (
          <div className={`absolute top-3 right-12 ${badgeClass}`}>
            {product.badge}
          </div>
        )}

        {/* Wishlist button */}
        <motion.button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${
            wishlisted ? 'bg-red-500 text-white shadow-md' : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white'
          }`}
          whileTap={{ scale: 0.85 }}
        >
          <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} />
        </motion.button>

        {/* Quick view overlay */}
        {onQuickView && (
          <motion.div
            className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <button
              onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
              className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-semibold shadow-lg hover:bg-primary hover:text-white transition-colors"
            >
              <Eye size={14} />
              Quick View
            </button>
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-gray-400 font-medium capitalize mb-1">{product.category}</p>
        <h3 className="font-heading font-semibold text-gray-900 text-sm leading-tight line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(product.rating) ? 'text-accent fill-accent' : 'text-gray-200 fill-gray-200'}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviewCount})</span>
        </div>

        {/* Price row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-primary text-lg">₹{product.salePrice}</span>
            {product.originalPrice > product.salePrice && (
              <span className="text-gray-400 text-sm line-through">₹{product.originalPrice}</span>
            )}
          </div>
          <motion.button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-primary text-white hover:bg-primary-600 hover:shadow-green'
            }`}
            whileTap={{ scale: 0.92 }}
          >
            <ShoppingCart size={13} />
            {added ? 'Added!' : 'Add'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
