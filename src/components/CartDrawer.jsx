import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductImageUrl } from '../utils/images';

export default function CartDrawer() {
  const { cartItems, cartTotal, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, clearCart } = useCart();

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            className="fixed inset-0 bg-black/40 z-50 cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <ShoppingBag size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-gray-900 text-lg">Your Cart</h3>
                  <p className="text-gray-400 text-xs">{cartItems.length} items</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {cartItems.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-gray-400 hover:text-red-500 transition-colors px-2 py-1 rounded-lg hover:bg-red-50"
                  >
                    Clear all
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
                    <ShoppingBag size={40} className="text-gray-300" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-gray-700 text-lg">Your cart is empty</p>
                    <p className="text-gray-400 text-sm mt-1">Add some healthy millet products!</p>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="btn-primary"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cartItems.map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    className="flex gap-3 bg-gray-50/70 rounded-2xl p-3"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl overflow-hidden shrink-0">
                      <img
                        src={getProductImageUrl(item.id, item.category)}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        onError={e => { e.target.src = `https://placehold.co/64x64/2F6F4E/FFFDF7?text=${encodeURIComponent(item.name[0])}`; }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm leading-tight line-clamp-1">{item.name}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{item.weight}</p>
                      <p className="text-primary font-bold text-sm mt-1">₹{item.salePrice}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-300 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                      <div className="flex items-center gap-1.5 bg-white rounded-full border border-gray-200 px-1.5 py-0.5">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-primary transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-semibold text-gray-900 w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-primary transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-100 p-6 space-y-4">
                {/* Free shipping progress */}
                {cartTotal < 599 && (
                  <div className="bg-accent/10 rounded-xl p-3">
                    <p className="text-xs text-gray-700">
                      Add <span className="font-bold text-primary">₹{599 - cartTotal}</span> more for FREE delivery! 🚚
                    </p>
                    <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-gradient rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, (cartTotal / 599) * 100)}%` }}
                      />
                    </div>
                  </div>
                )}
                {cartTotal >= 599 && (
                  <div className="bg-primary/10 rounded-xl p-3 text-sm text-primary font-semibold text-center">
                    🎉 You've unlocked FREE delivery!
                  </div>
                )}

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold text-gray-900">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Delivery</span>
                  <span className={cartTotal >= 599 ? 'text-primary font-semibold' : 'text-gray-900 font-bold'}>
                    {cartTotal >= 599 ? 'FREE' : '₹49'}
                  </span>
                </div>
                <div className="flex items-center justify-between font-bold text-lg border-t border-gray-100 pt-3">
                  <span>Total</span>
                  <span className="text-primary">₹{(cartTotal + (cartTotal >= 599 ? 0 : 49)).toLocaleString('en-IN')}</span>
                </div>

                <Link
                  to="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full btn-primary flex items-center justify-center gap-2 text-center"
                >
                  Proceed to Checkout
                  <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
