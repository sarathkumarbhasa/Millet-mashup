import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Categories', href: '/shop', hasDropdown: true },
  { label: 'Best Sellers', href: '/shop?filter=bestseller', badge: 'HOT', badgeColor: 'bg-red-500' },
  { label: 'Special Combos', href: '/shop?filter=combo', badge: 'OFFER', badgeColor: 'bg-accent text-gray-900' },
  { label: 'About', href: '/about' },
];

const categories = [
  { label: 'Millet Noodles', href: '/shop?cat=noodles' },
  { label: 'Millet Pasta', href: '/shop?cat=pasta' },
  { label: 'Millet Snacks', href: '/shop?cat=snacks' },
  { label: 'Millet Flour', href: '/shop?cat=flour' },
  { label: 'Millet Breakfast', href: '/shop?cat=breakfast' },
  { label: 'Cold Pressed Oils', href: '/shop?cat=oils' },
  { label: 'Natural Sweeteners', href: '/shop?cat=sweeteners' },
  { label: 'Kids Nutrition', href: '/shop?cat=kids' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount, cartTotal, wishlist, setIsCartOpen } = useCart();
  const location = useLocation();
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location]);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-gray-100'
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-green">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <ellipse cx="12" cy="14" rx="5" ry="7" fill="#F2C94C" opacity="0.9"/>
                <ellipse cx="8" cy="10" rx="3.5" ry="6" fill="#7FB77E" opacity="0.85" transform="rotate(-20 8 10)"/>
                <ellipse cx="16" cy="10" rx="3.5" ry="6" fill="#7FB77E" opacity="0.85" transform="rotate(20 16 10)"/>
                <circle cx="12" cy="6" r="2.5" fill="#FFFDF7"/>
              </svg>
            </div>
            <div>
              <p className={`font-heading font-extrabold text-lg leading-none tracking-tight ${scrolled ? 'text-primary' : 'text-white'}`}>
                Millet
              </p>
              <p className={`font-heading font-semibold text-xs leading-none tracking-widest ${scrolled ? 'text-accent' : 'text-accent'}`}>
                MASHUP
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <div key={link.label} className="relative" ref={link.hasDropdown ? dropdownRef : null}>
                {link.hasDropdown ? (
                  <button
                    className={`flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                      scrolled ? 'text-gray-700 hover:text-primary hover:bg-primary/5' : 'text-white/90 hover:text-white'
                    }`}
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                    onClick={() => setDropdownOpen(p => !p)}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    to={link.href}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                      location.pathname === link.href
                        ? scrolled ? 'text-primary bg-primary/8' : 'text-white bg-white/20'
                        : scrolled ? 'text-gray-700 hover:text-primary hover:bg-primary/5' : 'text-white/90 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {link.badge && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${link.badgeColor} ${link.badgeColor.includes('text') ? '' : 'text-white'}`}>
                        {link.badge}
                      </span>
                    )}
                  </Link>
                )}

                {/* Dropdown */}
                <AnimatePresence>
                  {link.hasDropdown && dropdownOpen && (
                    <motion.div
                      className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-card border border-gray-100 py-2 min-w-[200px] z-50"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      {categories.map(cat => (
                        <Link
                          key={cat.label}
                          to={cat.href}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:text-primary hover:bg-primary/5 transition-colors"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-1.5 md:gap-2">
            {/* Search */}
            <AnimatePresence>
              {searchOpen && (
                <motion.input
                  ref={searchRef}
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Escape') setSearchOpen(false);
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
                    }
                  }}
                  className={`px-4 py-1.5 rounded-full text-sm border outline-none focus:ring-2 focus:ring-primary/30 ${
                    scrolled ? 'border-gray-200 bg-gray-50 text-gray-900' : 'border-white/30 bg-white/90 text-gray-900'
                  }`}
                />
              )}
            </AnimatePresence>
            <button
              onClick={() => setSearchOpen(p => !p)}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                scrolled ? 'text-gray-600 hover:text-primary hover:bg-primary/10' : 'text-white hover:bg-white/20'
              }`}
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className={`w-9 h-9 rounded-full flex items-center justify-center relative transition-colors ${
                scrolled ? 'text-gray-600 hover:text-primary hover:bg-primary/10' : 'text-white hover:bg-white/20'
              }`}
              aria-label="Wishlist"
            >
              <Heart size={18} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                scrolled
                  ? 'bg-primary text-white hover:bg-primary-600 shadow-green'
                  : 'bg-white/20 text-white hover:bg-white/30 border border-white/30'
              }`}
              aria-label="Cart"
            >
              <ShoppingCart size={16} />
              <span className="hidden sm:inline">
                {cartCount > 0 ? `₹${cartTotal.toLocaleString('en-IN')}` : 'Cart'}
              </span>
              {cartCount > 0 && (
                <span className={`w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center ${
                  scrolled ? 'bg-accent text-gray-900' : 'bg-accent text-gray-900'
                }`}>
                  {cartCount}
                </span>
              )}
            </motion.button>

            {/* Hamburger */}
            <button
              className={`lg:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/20'
              }`}
              onClick={() => setMobileOpen(p => !p)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-80 bg-white z-50 lg:hidden shadow-2xl overflow-y-auto"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <ellipse cx="12" cy="14" rx="5" ry="7" fill="#F2C94C" opacity="0.9"/>
                        <ellipse cx="8" cy="10" rx="3.5" ry="6" fill="#7FB77E" opacity="0.85" transform="rotate(-20 8 10)"/>
                        <ellipse cx="16" cy="10" rx="3.5" ry="6" fill="#7FB77E" opacity="0.85" transform="rotate(20 16 10)"/>
                        <circle cx="12" cy="6" r="2.5" fill="#FFFDF7"/>
                      </svg>
                    </div>
                    <span className="font-heading font-bold text-primary">Millet Mashup</span>
                  </div>
                  <button onClick={() => setMobileOpen(false)} className="text-gray-400 hover:text-gray-600">
                    <X size={22} />
                  </button>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                    <Search size={16} className="text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      className="bg-transparent outline-none text-sm flex-1 text-gray-700 placeholder-gray-400"
                      onKeyDown={e => {
                        if (e.key === 'Enter' && e.target.value.trim()) {
                          window.location.href = `/shop?search=${encodeURIComponent(e.target.value)}`;
                        }
                      }}
                    />
                  </div>
                </div>

                <nav className="space-y-1">
                  {navLinks.map(link => (
                    <Link
                      key={link.label}
                      to={link.href}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-gray-700 hover:text-primary hover:bg-primary/5 font-medium transition-colors"
                    >
                      {link.label}
                      {link.badge && (
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${link.badgeColor} ${link.badgeColor.includes('text') ? '' : 'text-white'}`}>
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Categories</p>
                  <div className="space-y-1">
                    {categories.map(cat => (
                      <Link
                        key={cat.label}
                        to={cat.href}
                        className="block px-4 py-2.5 rounded-xl text-sm text-gray-600 hover:text-primary hover:bg-primary/5 transition-colors"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => { setIsCartOpen(true); setMobileOpen(false); }}
                    className="w-full btn-primary text-center flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={16} />
                    View Cart ({cartCount})
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
