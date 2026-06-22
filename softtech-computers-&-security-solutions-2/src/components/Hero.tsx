/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageCircle, CalendarDays, CheckCircle2, Shield, Settings, Laptop, Cpu, Activity, Video } from 'lucide-react';
import { useData } from '../context/DataContext';

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  const { siteSettings } = useData();

  // WhatsApp Chat link setup
  const cleanWhatsapp = siteSettings.whatsappNumber.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=Hi%20Softtech%20Computers%2C%20I%20would%20like%20to%2520enquire%2520about%2520your%2520IT%2520and%2520CCTV%2520services.`;

  const trustBadges = [
    { text: 'Expert Technicians', icon: Cpu, desc: 'Certified & Experienced' },
    { text: 'Home & Business Support', icon: Laptop, desc: 'At-home/Onsite support' },
    { text: 'Fast Diagnostics', icon: Activity, desc: 'Quick diagnostic checks' },
    { text: 'Affordable Pricing', icon: Settings, desc: 'Fair, transparent rates' },
    { text: 'CCTV & Security Experts', icon: Video, desc: 'Authorized system setups' }
  ];

  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:py-24 transition-colors duration-300 bg-slate-50 dark:bg-slate-950">
      
      {/* Cybersecurity Circuit Tech Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-70" />

      {/* Cyber gradient ambient lights */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/10 w-80 h-80 bg-pink-500/10 dark:bg-pink-500/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero copywriting column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Softtech Badge */}
            <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-wider text-pink-600 dark:text-pink-400 bg-pink-100/50 dark:bg-pink-950/30 border border-pink-200 dark:border-pink-900 rounded-full">
              <Shield size={12} className="animate-pulse" />
              Cooch Behar’s Trusted Technology Partner
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              {siteSettings.heroHeading || (
                <>
                  Reliable <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-cyan-400 dark:to-blue-500">Computer Repair</span>,{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">CCTV Installation</span> &amp; IT Support in Cooch Behar
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-sans max-w-2xl">
              {siteSettings.heroSubheading || "Softtech Computers & Security Solutions offers expert computer repair, AMC, data recovery, laptop & desktop servicing, printer support, and CCTV installation for homes and businesses. Enjoy peace of mind with high-quality certified support."}
            </p>

            {/* Direct Multi-path Call To Action Hub */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg">
              {/* Call Now Option: primary action to boost business conversion */}
              <a
                id="hero-call-now"
                href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-bold text-base leading-none bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-[1.02] shadow-xl hover:shadow-cyan-500/20 active:scale-95 transition-all text-center group cursor-pointer"
              >
                <Phone size={18} className="text-white group-hover:rotate-12 transition-transform" />
                <div className="text-left">
                  <span className="block text-xs uppercase opacity-75 font-mono">Instant Support</span>
                  <span className="block font-bold mt-0.5">{siteSettings.phonePrimary}</span>
                </div>
              </a>

              {/* WhatsApp direct customer messaging block */}
              <a
                id="hero-whatsapp"
                href={whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl border-2 border-slate-200 dark:border-slate-800 dark:hover:border-slate-700 bg-white/50 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900 text-slate-800 dark:text-white font-bold text-base hover:scale-[1.02] active:scale-95 transition-all text-center cursor-pointer"
              >
                <MessageCircle size={20} className="text-emerald-500 shrink-0" />
                <div className="text-left">
                  <span className="block text-xs uppercase text-slate-500 dark:text-slate-400 font-mono">Chat on WhatsApp</span>
                  <span className="block text-sm font-bold mt-0.5">Quick Assistance</span>
                </div>
              </a>

              {/* Instant free service request triggers enquiries quickly */}
              <button
                id="hero-get-quote"
                onClick={onOpenQuote}
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-bold text-base bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 hover:scale-[1.02] active:scale-95 transition-all shadow-lg hover:shadow-purple-500/20 text-center cursor-pointer"
              >
                <CalendarDays size={18} />
                <div className="text-left">
                  <span className="block text-xs uppercase opacity-75 font-mono">Zero Costs</span>
                  <span className="block font-bold mt-0.5">{siteSettings.ctaButtonText || "Get Free Quote"}</span>
                </div>
              </button>
            </div>

            {/* Quick Micro trust metrics on bottom */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 border-t border-slate-200/50 dark:border-slate-800/50">
              <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                <CheckCircle2 size={14} className="text-green-500" />
                100% SATISFACTION GUARANTEE
              </span>
              <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                <CheckCircle2 size={14} className="text-green-500" />
                SAME-DAY DIAGNOSIS IN COOCH BEHAR
              </span>
            </div>

          </motion.div>

          {/* Right futuristic computer interactive dashboard mock layout */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative mt-6 lg:mt-0"
          >
            {/* Dynamic visual box wrapping a vector schematic system monitoring */}
            <div className="relative mx-auto max-w-sm lg:max-w-none rounded-2xl border border-slate-200/70 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 p-6 shadow-2xl dark:shadow-slate-950/50 backdrop-blur-md">
              
              {/* Header card lights */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/50 dark:border-slate-800/50">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                </div>
                <div className="text-[10px] font-mono dark:text-cyan-400 text-blue-600 font-extrabold uppercase tracking-widest bg-cyan-400/10 dark:bg-cyan-500/10 px-2 py-0.5 rounded">
                  SYSTEM CORE: ACTIVE
                </div>
              </div>

              {/* Body visual schematic details */}
              <div className="py-6 space-y-6">
                
                {/* Visual computer network metrics */}
                <div className="p-3 bg-slate-100/50 dark:bg-slate-950/40 rounded-xl border border-slate-200/40 dark:border-slate-800/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-950/80 rounded-lg">
                      <Laptop className="text-blue-500 dark:text-cyan-400" size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 font-mono">LAPTOP RESOLUTION ENGINE</h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">Diagnosis of hardware failures</p>
                    </div>
                  </div>
                  <div className="text-right text-xs font-mono font-bold dark:text-emerald-400 text-green-600">
                    READY
                  </div>
                </div>

                {/* CCTV Stream feeds visualization */}
                <div className="p-3 bg-slate-100/50 dark:bg-slate-950/40 rounded-xl border border-slate-200/40 dark:border-slate-800/50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-pink-100 dark:bg-pink-950/80 rounded-lg">
                        <Video className="text-pink-500" size={18} />
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 font-mono">SECURE CCTV FEEDS</h4>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">NVR stream network sync</p>
                      </div>
                    </div>
                    <span className="flex items-center gap-1 text-[9px] bg-red-400/10 text-red-500 px-1.5 py-0.5 font-bold rounded animate-pulse">
                      ● LIVE
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="aspect-video bg-slate-200 dark:bg-slate-900 rounded border border-slate-300 dark:border-slate-800 relative overflow-hidden flex items-center justify-center">
                      <span className="absolute top-1 left-1.5 text-[8px] font-mono text-slate-400">CAM_01: FRONT</span>
                      <div className="w-2 h-2 rounded-full bg-red-500 absolute top-1.5 right-1.5 animate-pulse" />
                      <Video size={16} className="text-slate-400 opacity-40" />
                    </div>
                    <div className="aspect-video bg-slate-200 dark:bg-slate-900 rounded border border-slate-300 dark:border-slate-800 relative overflow-hidden flex items-center justify-center">
                      <span className="absolute top-1 left-1.5 text-[8px] font-mono text-slate-400">CAM_02: BILLING</span>
                      <div className="w-2 h-2 rounded-full bg-red-500 absolute top-1.5 right-1.5 animate-pulse" />
                      <Video size={16} className="text-slate-400 opacity-40" />
                    </div>
                  </div>
                </div>

                {/* Hard disk recovery progress monitor illustration */}
                <div className="p-3 bg-slate-100/50 dark:bg-slate-950/40 rounded-xl border border-slate-200/40 dark:border-slate-800/50 space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="dark:text-slate-300 text-slate-700 font-bold">DEEP DATA RECOVERY ENGINE</span>
                    <span className="text-cyan-500 font-bold">98.4% COMPLETE</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 h-full rounded-full animate-pulse" style={{width: '98.4%'}} />
                  </div>
                </div>

              </div>

              {/* Decorative circuit line nodes linking dashboard design */}
              <div className="flex justify-between text-[9px] font-mono text-slate-400 pt-2 border-t border-slate-200/50 dark:border-slate-800/50">
                <span>STCSS.V2.BUILD</span>
                <span>LATENCY: 12MS</span>
                <span className="dark:text-cyan-400 text-blue-500 font-bold">100% ONLINE</span>
              </div>
            </div>

            {/* Glowing highlight sphere behind */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-blue-500/20 to-transparent blur-2xl pointer-events-none rounded-b-3xl" />
          </motion.div>

        </div>

        {/* 5 Requested Key Trust Badges Section underneath */}
        <div className="mt-16 xl:mt-24">
          <p className="text-center text-xs uppercase font-mono tracking-widest text-slate-500 dark:text-slate-400 font-bold mb-8">
            Why Hundreds of Clients in West Bengal Choose Softtech
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 lg:gap-6">
            {trustBadges.map((badge, idx) => (
              <motion.div
                key={badge.text}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                className="flex flex-col items-center text-center p-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850/70 hover:border-blue-500 dark:hover:border-cyan-500 hover:scale-105 rounded-xl shadow-sm hover:shadow-lg dark:hover:shadow-cyan-400/5 transition-all duration-300"
              >
                <div className="p-2 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-cyan-950 dark:to-slate-900 text-blue-600 dark:text-cyan-400 rounded-lg mb-3">
                  <badge.icon size={22} />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                  {badge.text}
                </h3>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-mono">
                  {badge.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
