/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare, Quote, User } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Anirban Das',
      role: 'Owner, Riverside Retreat Homestay',
      content: 'The OTA and Revenue Management from Softtech completely changed our homestay business. Under their guidance, our listings on Booking.com and MMT ranked higher, and our room occupancy doubled in just two months! Highly recommended for all hotel/resort owners in North Bengal.',
      rating: 5,
      service: 'OTA & Revenue Management'
    },
    {
      name: 'Rajinder Sharma',
      role: 'Manager, Duttson Pharma Solutions',
      content: 'Our corporate office in Cooch Behar depends on Softtech Computers for all server maintenance and hardware setups. Their Annual Maintenance Contract (AMC) is extremely proactive, always responding to our workstation calls within thin minutes.',
      rating: 5,
      service: 'Enterprise AMC Contract'
    },
    {
      name: 'Priyanka Sen',
      role: 'Director, Little Buds Pre-School',
      content: 'We contracted Softtech for CCTV installation across our entire school classrooms and playground campus. The IP camera setups are crystal clear and linked straight to our mobile phones. We monitor live streams smoothly from anywhere.',
      rating: 5,
      service: 'CCTV Security Setup'
    },
    {
      name: 'Rohan Jha',
      role: 'Software Developer',
      content: 'My high-end coding laptop was turning off due to severe motherboard liquid damage. Softtech did a brilliant chip-level diagnostic and fixed it at a fraction of the cost quoted by brand service centers. Truly the best repair lab in Cooch Behar.',
      rating: 5,
      service: 'Laptop Chip-Level Repair'
    }
  ];

  return (
    <section id="testimonials" className="py-20 transition-colors duration-300 bg-slate-50 dark:bg-slate-950 scroll-mt-10 border-t border-slate-200/50 dark:border-slate-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
            <span>CLIENT TRUST & FEEDBACK</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Loved By Local Businesses &amp; Families
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed">
            See feedback from hospitality operations, medical complexes, and residents who rely on Softtech for professional IT repairs, digital security setups, and business revenue growth.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850 hover:border-purple-500/30 dark:hover:border-purple-500/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Decorative block quote mark */}
              <Quote className="absolute right-6 top-6 w-14 h-14 text-slate-100 dark:text-slate-850 group-hover:text-purple-500/10 transition-colors pointer-events-none -z-0" />

              <div className="relative z-10 space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed italic">
                  "{test.content}"
                </p>
              </div>

              {/* Client info */}
              <div className="relative z-10 pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-950 flex items-center justify-center text-slate-400 border border-slate-200 dark:border-slate-800">
                  <User size={20} />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-white">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-sans">
                    {test.role}
                  </p>
                  <span className="inline-block mt-1 text-[9px] font-mono font-bold bg-purple-100/50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 px-2 py-0.5 rounded uppercase tracking-wide">
                    {test.service}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
