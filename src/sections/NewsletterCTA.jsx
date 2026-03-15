import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Bell, CheckCircle2 } from 'lucide-react';

export default function NewsletterCTA() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-20 md:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white/5 backdrop-blur-md rounded-[3rem] p-8 md:p-16 border border-white/10 relative overflow-hidden">
          {/* Decoration */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />

          <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
            <motion.div
              className="w-20 h-20 bg-accent rounded-3xl flex items-center justify-center mb-8 shadow-lg"
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', damping: 15 }}
            >
              <Bell size={40} className="text-gray-900" />
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl font-black font-heading text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Join the <span className="text-accent italic text-shadow-sm">Healthy Revolution</span>
            </motion.h2>

            <motion.p
              className="text-white/70 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Get weekly nutrition tips, exclusive farm-fresh recipes, and early access to new launches. Zero spam, only pure goodness.
            </motion.p>

            {subscribed ? (
              <motion.div
                className="bg-accent/20 border border-accent/30 text-accent px-8 py-6 rounded-3xl flex items-center gap-4"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <CheckCircle2 size={32} />
                <div className="text-left">
                  <p className="font-bold text-xl">You're on the list!</p>
                  <p className="text-accent/80 font-medium">Check your inbox for a special welcome surprise. 🎁</p>
                </div>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                className="w-full max-w-lg flex flex-col md:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex-1 relative">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 px-6 py-5 rounded-2xl outline-none focus:ring-2 focus:ring-accent transition-all text-base font-medium"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-accent text-gray-900 px-8 py-5 rounded-2xl font-black font-heading text-base hover:shadow-[0_0_30px_rgba(242,201,76,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 shrink-0"
                >
                  SUBSCRIBE NOW
                  <Send size={18} />
                </button>
              </motion.form>
            )}

            <motion.p
              className="text-white/40 text-xs mt-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              By subscribing, you agree to our Privacy Policy and Terms of Service.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
