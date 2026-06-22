/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, Clock, Users, ShieldCheck, MapPin } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function About() {
  const { siteSettings } = useData();

  const stats = [
    { value: '8+', label: 'Years Of Service', icon: Award },
    { value: '1,500+', label: 'Devices Serviced', icon: Users },
    { value: '100%', label: 'Secure Data Privacy', icon: ShieldCheck },
    { value: '30 Min', label: 'Average Diagnosis', icon: Clock }
  ];

  return (
    <section id="about" className="py-20 transition-colors duration-300 bg-slate-50 dark:bg-slate-950 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Brand representation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            {/* Visual tech badge representation */}
            <div className="relative p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 dark:bg-cyan-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
              
              <div className="space-y-6 relative">
                <div className="text-pink-500 font-mono text-xs font-bold uppercase tracking-widest">
                  Est. Cooch Behar, West Bengal
                </div>
                
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white leading-snug">
                  Your Reliable IT &amp; Surveillance Partner
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                  Located near the NBSTC Bus Terminus on Keshab Road, Softtech Computers &amp; Security Solutions was founded on the principle of bringing fast, honest, and certified technical solutions at transparent, affordable pricing.
                </p>

                {/* Lab Location Block */}
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200/50 dark:border-slate-800 flex gap-3">
                  <MapPin size={22} className="text-pink-500 shrink-0" />
                  <div>
                    <h5 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 font-mono">STAFF OFFICE LABORATORY</h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                      {siteSettings.address || "Duttson Medical Complex, 2nd Floor, Cooch Behar - 736101"}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900">
                    <span className="block text-2xl font-display font-black text-blue-600 dark:text-cyan-400">100%</span>
                    <span className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 dark:text-slate-400 mt-1">
                      LOCAL EXPERTS
                    </span>
                  </div>
                  <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900">
                    <span className="block text-2xl font-display font-black text-pink-500">24/7</span>
                    <span className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 dark:text-slate-400 mt-1">
                      AMC RESPONSE
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing neon decorative background lights */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-purple-500/10 rounded-full blur-[80px] -z-10 pointer-events-none" />
          </motion.div>

          {/* Right Column: Story Copy and stats counters */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-1 bg-pink-100/55 dark:bg-pink-950/40 text-pink-600 dark:text-pink-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
              <span>GET TO KNOW US</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {siteSettings.aboutHeading || "About Softtech Computers & Security Solutions"}
            </h2>
            <div className="h-1.5 w-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full" />

            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              {siteSettings.aboutContent ? (
                siteSettings.aboutContent.split('\n\n').map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))
              ) : (
                <>
                  <p>
                    Softtech Computers &amp; Security Solutions is Cooch Behar’s ultimate IT and surveillance system provider. We are dedicated to providing fast and reliable repair, installation, and preventative maintenance support for 
                    <strong className="text-slate-900 dark:text-white"> homes, retail stores, corporate offices, government facilities, and warehousing centers</strong>.
                  </p>
                  <p>
                    Our expert in-house engineers are specialists in diagnosing complicated motherboard chip-level failures, upgrading computer networks, retrieving critical deleted records, repairing industrial printers, and creating complete cybersecurity infrastructures with premium CCTV systems.
                  </p>
                  <p>
                    We prioritize user privacy and complete transparent service. From the initial diagnostic checkup to final component testing and handoff, you will receive real-time repair trackers and clear billing.
                  </p>
                </>
              )}
            </div>

            {/* Statistics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="flex items-center gap-2 justify-center sm:justify-start text-blue-600 dark:text-cyan-400 mb-1">
                    <stat.icon size={16} />
                    <span className="text-2xl font-display font-extrabold text-slate-800 dark:text-white">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-xs uppercase font-mono tracking-wider text-slate-500 dark:text-slate-400 font-bold leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
