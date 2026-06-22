/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Video, Smartphone, Settings, ShieldCheck, CheckCircle, HelpCircle, Eye } from 'lucide-react';

interface CCTVSectionProps {
  onOpenQuoteWithService: (serviceName: string) => void;
}

export default function CCTVSection({ onOpenQuoteWithService }: CCTVSectionProps) {
  const cctvCapabilities = [
    {
      title: 'Premium CCTV Camera Setup',
      desc: 'Precision placement & mounting of indoor domes, weatherproof outdoor bullet cameras, and motorized PTZ cameras.',
      icon: Video
    },
    {
      title: 'DVR/NVR Configuration & Storage Tuning',
      desc: 'Installing authorized security hard drives designed for 24/7 continuous writing, resolving system lag, and setting up motion alert triggers.',
      icon: Settings
    },
    {
      title: 'Remote Mobile Live Viewing Setup',
      desc: 'Seamlessly link your camera DVR/NVR online so you can monitor HD streams on your iPhone, Android device or computer from anywhere.',
      icon: Smartphone
    },
    {
      title: 'Preventative Onsite Maintenance',
      desc: 'Regular diagnosis of signal cabling, power supplies, camera glass cleaning, water seals, and hard drive firmware support.',
      icon: ShieldCheck
    }
  ];

  const targetLocations = [
    { name: 'Residential Homes', desc: 'Secure entry gates, porch paths, and backyards.' },
    { name: 'Retail Shops & Showrooms', desc: 'Monitor inventory, checkout billing counters, and verify shoplifting security.' },
    { name: 'Offices & Corporate Floors', desc: 'Employee attendance, safety records, and valuable workspace storage.' },
    { name: 'Commercial Warehouses', desc: 'Loading dock tracking, peripheral perimeter protection, and high-value equipment checks.' }
  ];

  return (
    <section id="cctv" className="py-20 transition-colors duration-300 bg-white dark:bg-slate-900 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1 bg-pink-50 dark:bg-pink-950/45 text-pink-600 dark:text-pink-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
              <span>AUTHORIZED SECURITY SYSTEMS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Secure Your Home &amp; Business with Professional CCTV Installation
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full" />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button
              id="cctv-quote-top-btn"
              onClick={() => onOpenQuoteWithService('CCTV Installation')}
              className="px-6 py-3.5 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:scale-105 active:scale-95 text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-pink-500/20 transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Eye size={18} />
              Book CCTV Onsite Consultation
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left panel: 4 core capabilities */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cctvCapabilities.map((cap) => (
              <div key={cap.title} className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-205 dark:border-slate-850 flex flex-col justify-between">
                <div>
                  <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-pink-500 rounded-xl mb-4 w-12 h-12 flex items-center justify-center shadow-xs">
                    <cap.icon size={22} />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white font-sans mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                    {cap.desc}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-900">
                  <span className="text-[10px] font-mono uppercase bg-pink-100/50 dark:bg-pink-950/30 text-pink-600 dark:text-pink-400 font-bold px-2 py-0.5 rounded">
                    PROFESSIONAL SERVICE
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right panel: target locations with styled boxes */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/30 dark:border-slate-850">
              <h3 className="text-lg font-bold font-display text-slate-800 dark:text-white mb-4">
                Tailored Security Scenarios
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-450 leading-relaxed font-sans mb-6">
                No two properties are identical. We perform thorough building audits, mapping out blindspots, light interference and cabling distances to choose the perfect camera lenses for your environment.
              </p>

              <div className="space-y-4">
                {targetLocations.map((loc) => (
                  <div key={loc.name} className="flex gap-3">
                    <div className="p-1 rounded-full bg-blue-100 dark:bg-blue-950/70 text-blue-600 dark:text-cyan-400 shrink-0 h-6 w-6 flex items-center justify-center mt-0.5">
                      <CheckCircle size={14} strokeWidth={3} />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                        {loc.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                        {loc.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instant conversion helper box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-pink-500/5 via-rose-500/5 to-purple-500/5 border border-pink-500/25 dark:border-pink-500/20">
              <h4 className="text-sm font-extrabold text-pink-600 dark:text-pink-400 font-mono uppercase">
                FREE SECURITY AUDIT IN COOCH BEHAR
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                We provide zero-cost on-site walkthrough audits for commercial locations and warehouses, helping you finalize DVR/NVR layouts without and before any payment.
              </p>
              <button
                id="cctv-audit-call"
                onClick={() => onOpenQuoteWithService('Free CCTV Security Audit')}
                className="mt-4 px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                Claim Free Audit
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
