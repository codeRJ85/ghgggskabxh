/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Check, ClipboardList, ShieldAlert, Cpu, Laptop, Users, MailCheck } from 'lucide-react';

interface AMCSectionProps {
  onOpenQuoteWithService: (serviceName: string) => void;
}

export default function AMCSection({ onOpenQuoteWithService }: AMCSectionProps) {
  const amcFeatures = [
    { title: 'Regular System Checkups', desc: 'Monthly proactive physical & virtual system cleanups to prevent parts overheating.' },
    { title: 'Hardware & Software Troubleshooting', desc: 'Instant debugging for OS errors, blue screens, software glitches and connectivity lags.' },
    { title: 'Network Infrastructure Checksets', desc: 'Managing corporate LAN cablings, routers, switches and VPN configurations.' },
    { title: 'Printer Maintenance & Refills', desc: 'Onsite printer driver setups, mechanical troubleshooting, drum issues, and instant toner refills.' },
    { title: 'Professional CCTV Monitoring Maintenance', desc: 'Monthly verification of NVR status, CCTV lens cleaning, hard drive health, and cloud sync.' },
    { title: 'Priority Emergency Callouts', desc: 'Dedicated 2-hour technician onsite deployment in Cooch Behar during critical business breakdowns.' }
  ];

  return (
    <section id="amc" className="py-20 transition-colors duration-300 bg-slate-50 dark:bg-slate-950 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Grid */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1 bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
            <span>PREVENTIVE IT PROTECTION</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            AMC Plans for Offices, Shops &amp; Businesses
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed">
            Eliminate sudden technology failures, severe system crashes, and secure your CCTV cameras. Partner with Softtech for cost-effective Annual Maintenance contracts.
          </p>
        </div>

        {/* Detailed Layout - List & CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel amc copy checklists */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-semibold">
              Complete Corporate IT &amp; CCTV Health Packages
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
              Our AMC (Annual Maintenance Contract) packages provide routine inspections and fast breakdown support. Perfect for educational facilities, healthcare institutions, retail stores, warehouses, and small offices in Cooch Behar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {amcFeatures.map((feat) => (
                <div key={feat.title} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 flex gap-3 shadow-xs">
                  <div className="p-1 rounded-lg bg-green-100 dark:bg-emerald-950/50 text-green-600 dark:text-emerald-400 shrink-0">
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 font-sans">
                      {feat.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right quick AMC Estimate calculator highlight card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="p-6 rounded-2xl border border-purple-200/60 dark:border-purple-900/60 bg-gradient-to-br from-white to-purple-50/25 dark:from-slate-900 dark:to-purple-950/20 shadow-xl relative overflow-hidden group">
              {/* Abs decoration blob */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl" />

              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-purple-600 dark:text-purple-400 bg-purple-100/50 dark:bg-purple-950/40 px-2.5 py-1 rounded">
                    TAILORED B2B PROTECTION
                  </span>
                  <ClipboardList size={20} className="text-purple-500 dark:text-purple-400 animate-pulse" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white font-display">
                    Preventive Maintenance Saves 60% On IT Repair Costs
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                    With an active AMC contract, our engineers detect problems before they disrupt operations. No emergency billing, no unexpected expenses, and maximum uptime for your employees.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex justify-between items-center text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span>Priority Support Response</span>
                    <span className="font-extrabold dark:text-cyan-400 text-blue-600 uppercase">Under 2h ON-SITE</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span>Scheduled Diagnostic Checks</span>
                    <span className="font-extrabold text-slate-800 dark:text-slate-200 uppercase">Monthly Routine</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span>CCTV Security Coverage</span>
                    <span className="font-extrabold text-slate-800 dark:text-slate-200 uppercase">CAMERA + DVR INCLUDED</span>
                  </div>
                </div>

                <button
                  id="amc-request-btn"
                  onClick={() => onOpenQuoteWithService('Computer AMC Services')}
                  className="w-full py-4 text-center text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 font-bold rounded-xl shadow-lg hover:shadow-purple-500/20 active:scale-95 transition-all text-sm cursor-pointer"
                >
                  Request AMC Quote
                </button>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
