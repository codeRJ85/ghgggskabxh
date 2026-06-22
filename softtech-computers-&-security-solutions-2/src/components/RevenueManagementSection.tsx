/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, LineChart, Target, Users, CalendarCheck, ShieldCheck, Pocket, DollarSign } from 'lucide-react';

interface RevenueManagementSectionProps {
  onOpenQuoteWithService: (serviceName: string) => void;
}

export default function RevenueManagementSection({ onOpenQuoteWithService }: RevenueManagementSectionProps) {
  const strategies = [
    {
      title: 'Dynamic Room Rate Optimization',
      desc: 'Formulate algorithmic prices responsive to real-time market occupancy, demand curves, and local tourist footfall spikes to capture peak marginal values.',
      icon: DollarSign,
      color: 'blue'
    },
    {
      title: 'Active Competitor Monitoring',
      desc: 'Implement automated track checks across adjacent hotel brands and rates on Agoda or MMT, adapting your inventories to secure competitive edge pricing.',
      icon: Target,
      color: 'cyan'
    },
    {
      title: 'Seasonal Pricing Configurations',
      desc: 'Structure comprehensive seasonal tariff systems to lock in loyal bookings during dry periods, and exponentially scale base revenues during Durga Puja, winter seasons, or local holidays.',
      icon: CalendarCheck,
      color: 'pink'
    },
    {
      title: 'Occupancy Margin Stabilization',
      desc: 'Bridge low weekday voids and shoulder nights using specialized last-minute cancellation promotions and package bundling setups for corporate teams.',
      icon: Users,
      color: 'purple'
    }
  ];

  const valueFactors = [
    { label: 'Dynamic Price Parity', value: 'Instant setup of competitive pricing maps without channel gaps.' },
    { label: 'Weekly Performance Logs', value: 'Detailed reporting sheets analyzing ARR (Average Room Rate) and RevPAR gains.' },
    { label: 'Expert Revenue Analysts', value: 'Dedicated growth professionals monitoring local market indices daily.' },
    { label: 'Scalable Direct Booking Relief', value: 'Transforming platform watchers into high-margin direct inbound callers.' }
  ];

  return (
    <section id="revenue-management" className="py-20 transition-colors duration-300 bg-slate-50 dark:bg-slate-950 scroll-mt-10 border-t border-slate-200/50 dark:border-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title with Custom Accent Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
              <span>FINANCIAL ADVANCEMENTS & ARR OPTIMIZATION</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Hospitality Revenue Management Systems
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full" />
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Unlock the maximum earning potential of your property. We configure scientific pricing and calendar management strategies designed to boost your Average Room Rate (ARR) and occupancy margins.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button
              id="revenue-quote-top-btn"
              onClick={() => onOpenQuoteWithService('Revenue Management')}
              className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-105 active:scale-95 text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-cyan-400/20 transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <LineChart size={18} />
              Analyze Your Hotel RevPAR
            </button>
          </div>
        </div>

        {/* Strategies Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Strategies columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {strategies.map((strat) => {
              const accentColor = strat.color === 'cyan' 
                ? 'text-cyan-500 bg-cyan-500/5 border-cyan-500/20' 
                : strat.color === 'pink' 
                ? 'text-pink-500 bg-pink-500/5 border-pink-500/20'
                : strat.color === 'purple' 
                ? 'text-purple-500 bg-purple-500/5 border-purple-500/20' 
                : 'text-blue-500 bg-blue-500/5 border-blue-500/20';

              return (
                <div key={strat.title} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850 hover:shadow-lg transition-all duration-300">
                  <div className={`p-3 border rounded-xl mb-4 w-12 h-12 flex items-center justify-center ${accentColor}`}>
                    <strat.icon size={22} />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white mb-2 font-display">
                    {strat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                    {strat.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right hand layout showing audit parameters mapping */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850">
              <h3 className="text-lg font-bold font-display text-slate-800 dark:text-white mb-4">
                Structured Growth Program
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans mb-6">
                Our in-house professional consultants analyze your historical booking charts to isolate weak occupancy loops and devise dynamic multiplier tariffs:
              </p>

              <div className="space-y-4">
                {valueFactors.map((factor) => (
                  <div key={factor.label} className="flex gap-3 border-l-2 border-blue-500 pl-4">
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                        {factor.label}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug font-sans">
                        {factor.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Neon Accent banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-indigo-500/5 border border-cyan-500/25 dark:border-cyan-500/20">
              <h4 className="text-sm font-extrabold text-cyan-500 dark:text-cyan-400 font-mono uppercase">
                RevPAR analysis checklist
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Connect directly with Softtech Computers’ Business division. Our pricing specialists provide a comprehensive pricing diagnostic mapping room slot rate leakage risks.
              </p>
              <button
                onClick={() => onOpenQuoteWithService('Revenue Management Review')}
                className="mt-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 text-white font-bold text-xs rounded-lg shadow-sm transition-all cursor-pointer"
              >
                Inquire Pricing Diagnostic
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
