import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin, ArrowRight, Heart } from 'lucide-react';

const footerLinks = [
  {
    title: 'Shop Categories',
    links: [
      { label: 'Millet Noodles', href: '/shop?cat=noodles' },
      { label: 'Millet Pasta', href: '/shop?cat=pasta' },
      { label: 'Kids Nutrition', href: '/shop?cat=kids' },
      { label: 'High Protein', href: '/shop?goal=protein' },
      { label: 'Best Sellers', href: '/shop?filter=bestseller' },
    ],
  },
  {
    title: 'Customer Service',
    links: [
      { label: 'Track Order', href: '/track-order' },
      { label: 'Return Policy', href: '#' },
      { label: 'Shipping Info', href: '#' },
      { label: 'Contact Us', href: '#' },
      { label: 'FAQs', href: '#' },
    ],
  },
  {
    title: 'About the Brand',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'Why Millets?', href: '#' },
      { label: 'Sourcing', href: '#' },
      { label: 'Certified Organic', href: '#' },
      { label: 'Sustainability', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2 pr-4 lg:pr-12">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-green">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <ellipse cx="12" cy="14" rx="5" ry="7" fill="#F2C94C" />
                  <ellipse cx="8" cy="10" rx="3" ry="5.5" fill="#7FB77E" transform="rotate(-20 8 10)" opacity="0.9" />
                  <ellipse cx="16" cy="10" rx="3" ry="5.5" fill="#7FB77E" transform="rotate(20 16 10)" opacity="0.9" />
                </svg>
              </div>
              <div>
                <p className="font-heading font-black text-xl leading-none text-primary">Millet Mashup</p>
                <p className="font-heading font-semibold text-[10px] leading-none text-accent tracking-[.3em] uppercase mt-1">Farm to Kitchen</p>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm">
              We are on a mission to bring the ancient nutritional wisdom of Indian millets to every modern household. Pure, organic, and ethically sourced.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all border border-gray-100"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Cols */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading font-bold text-gray-900 text-sm uppercase tracking-widest mb-6">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-gray-500 text-sm hover:text-primary transition-colors flex items-center gap-1 group"
                    >
                      <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Col */}
          <div>
            <h4 className="font-heading font-bold text-gray-900 text-sm uppercase tracking-widest mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <p className="text-gray-500 text-sm">
                  123 Organic Lane, Farm District<br />
                  Jaipur, Rajasthan, 302001
                </p>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <p className="text-gray-500 text-sm">+91 98765 43210</p>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <p className="text-gray-500 text-sm">hello@milletmashup.com</p>
              </li>
            </ul>

            {/* Payment Icons */}
            <div className="mt-8">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Secure Payments</p>
              <div className="flex flex-wrap gap-2 opacity-60">
                {['UPI', 'VISA', 'MasterCard', 'Amex', 'RazorPay'].map(p => (
                  <div key={p} className="px-2 py-1 bg-gray-100 border border-gray-200 rounded text-[10px] font-black text-gray-500">{p}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Millet Mashup (OPC) Private Limited. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-gray-600 text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-gray-600 text-xs transition-colors">Terms of Use</a>
            <div className="flex items-center gap-1 text-gray-400 text-xs">
              Built with <Heart size={10} className="text-red-400 fill-red-400" /> in India
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
