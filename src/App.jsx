import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './sections/Footer';
import CartDrawer from './components/CartDrawer';
import { CartProvider } from './context/CartContext';

// Pages
import Home from './pages/Home';

// Placeholder Pages for demo
const PlaceholderPage = ({ title }) => (
  <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-[60vh]">
    <h1 className="text-4xl font-bold font-heading mb-4">{title}</h1>
    <p className="text-gray-500">This organic {title} page is currently being harvested for you. Check back soon!</p>
    <div className="mt-8 p-12 bg-cream rounded-3xl border-2 border-dashed border-primary/20 flex items-center justify-center text-primary/40 font-heading font-black text-2xl uppercase tracking-widest">
      Coming Soon
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <CartProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <CartDrawer />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<PlaceholderPage title="Organic Shop" />} />
              <Route path="/about" element={<PlaceholderPage title="Our Journey" />} />
              <Route path="/track-order" element={<PlaceholderPage title="Track Order" />} />
              <Route path="/cart" element={<PlaceholderPage title="Your Basket" />} />
              <Route path="/wishlist" element={<PlaceholderPage title="Wishlist" />} />
              <Route path="/product/:id" element={<PlaceholderPage title="Product Detail" />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;
