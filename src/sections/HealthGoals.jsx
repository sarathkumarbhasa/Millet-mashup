import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { healthGoals } from '../data/mockData';

export default function HealthGoals() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <motion.p
            className="text-primary font-semibold text-sm tracking-widest uppercase mb-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Personalized Nutrition
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Choose by <span className="text-primary">Health Goals</span>
          </motion.h2>
          <motion.p
            className="section-subtitle max-w-xl mx-auto mt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Every body is unique. Find the perfect millet blend tailored to your specific health journey.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {healthGoals.map((goal, i) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
            >
              <Link
                to={`/shop?goal=${goal.id}`}
                className={`block p-6 rounded-3xl bg-gradient-to-br ${goal.gradient} border border-white hover:shadow-card transition-all duration-300 group h-full`}
              >
                <div className="text-4xl mb-4">{goal.icon}</div>
                <h3 className="font-heading font-bold text-gray-900 text-base leading-tight mb-2">
                  {goal.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{goal.description}</p>
                <div
                  className="mt-4 flex items-center gap-1 text-sm font-semibold opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                  style={{ color: goal.color }}
                >
                  Explore <ArrowRight size={14} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
