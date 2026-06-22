/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Zap, 
  BadgeIndianRupee, 
  MonitorSmartphone, 
  Briefcase, 
  MapPin, 
  HeartHandshake 
} from 'lucide-react';

export default function WhyChooseUs() {
  const highlights = [
    {
      title: 'Experienced Technicians',
      desc: 'Expert computer, network and CCTV engineers with over 8+ years of hands-on troubleshooting experience.',
      icon: Users,
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: 'Quick Diagnosis & Repair',
      desc: 'No endless waiting. We offer fast 30-minute diagnostic checkups to get your devices repaired quickly.',
      icon: Zap,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Affordable Pricing',
      desc: 'Fair, transparent flat-rate repair service without hidden surprise fees. Verified parts, clear pricing.',
      icon: BadgeIndianRupee,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Universal Hardware Support',
      desc: 'Complete servicing for laptops, desktops, computer parts, printers, CCTV systems, and peripheral accessories of all major brands.',
      icon: MonitorSmartphone,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Flexible Business AMC',
      desc: 'Annual Maintenance Contracts tailored to protect your business systems and CCTV from downtime.',
      icon: Briefcase,
      color: 'from-purple-500 to-indigo-500'
    },
    {
      title: 'Trusted Local Support',
      desc: 'A physical premium technical laboratory in Cooch Behar, West Bengal. Always approachable, always local.',
      icon: MapPin,
      color: 'from-red-500 to-pink-500'
    },
    {
      title: 'Professional After-Service Support',
      desc: 'Every service is backed by warranties, quick responses, and follow-ups to ensure your systems perform perfectly.',
      icon: HeartHandshake,
      color: 'from-teal-500 to-emerald-500'
    }
  ];

  return (
    <section className="py-20 transition-colors duration-300 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1 bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
            <span>UNMATCHED QUALITY PROPOSITION</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Why Choose Softtech Computers?
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-350 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            We combine expert repairs with honest communication, providing premium IT &amp; security maintenance.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {highlights.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="group flex flex-col p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-105 dark:border-slate-850 hover:border-slate-300 dark:hover:border-slate-800 hover:shadow-lg dark:hover:shadow-cyan-400/5 transition-all duration-300"
            >
              {/* Modern Grid Header element */}
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-md shadow-slate-300/10 dark:shadow-none shrink-0`}>
                  <item.icon size={20} />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
