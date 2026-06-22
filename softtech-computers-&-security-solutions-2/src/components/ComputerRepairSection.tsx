/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Laptop, Cpu, Settings, Wrench, RefreshCw, Layers, CheckCircle } from 'lucide-react';

interface ComputerRepairSectionProps {
  onOpenQuoteWithService: (serviceName: string) => void;
}

export default function ComputerRepairSection({ onOpenQuoteWithService }: ComputerRepairSectionProps) {
  const repairFeatures = [
    {
      title: 'Chip-Level Motherboard Repair',
      desc: 'Advanced motherboard diagnostics, BGA graphics chip reballing, logic IC replacement, liquid damage recovery, and circuit-level short tracking.',
      icon: Cpu,
      accent: 'cyan'
    },
    {
      title: 'Operating System & Software Tune-Up',
      desc: 'Genuine Windows/OS licensing, professional driver optimization, persistent malware/virus deletion, registry cleanup, and backup planning.',
      icon: Settings,
      accent: 'pink'
    },
    {
      title: 'Hardware Upgrade & Optimization',
      desc: 'Supercharge slow laptops and desktops with high-speed NVMe SSDs, dual-channel RAM configurations, high-grade thermal paste replacements, and cooling fan repairs.',
      icon: RefreshCw,
      accent: 'purple'
    },
    {
      title: 'Custom Desktop & Server Building',
      desc: 'Precision assembly of workstation rigs, gaming PCs, and high-performance server towers configured for offices and billing systems in Cooch Behar.',
      icon: Laptop,
      accent: 'indigo'
    }
  ];

  const highlights = [
    { title: 'Certified Lab Technicians', desc: 'Repairs performed by expert hardware engineers with years of experience.' },
    { title: 'Genuine Spare Parts Only', desc: 'Original screens, batteries, keyboards, and components with solid warranty coverage.' },
    { title: 'Transparent Cost Estimates', desc: 'No hidden charges. Clear diagnostics, immediate pricing, and secure tracking.' },
    { title: 'No Fix, No Fee Guarantee', desc: 'If we cannot resolve your computer hardware failure, you pay nothing for repair trials.' }
  ];

  return (
    <section id="computer-repair" className="py-20 transition-colors duration-300 bg-slate-50 dark:bg-slate-950 scroll-mt-10 border-t border-slate-200/50 dark:border-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1 bg-cyan-50 dark:bg-cyan-950/45 text-cyan-600 dark:text-cyan-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
              <span>EXPERT CHIP-LEVEL servicing</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Premium Laptop &amp; Desktop Repair Lab
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-cyan-500 through-purple-500 to-pink-500 rounded-full" />
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Facing starting failures, power short circuits, blue screens, or constant heating issues in Cooch Behar? We provide expert local hardware and software diagnostics.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button
              id="repair-quote-top-btn"
              onClick={() => onOpenQuoteWithService('Computer Repair')}
              className="px-6 py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:scale-105 active:scale-95 text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-cyan-500/20 transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Wrench size={18} />
              Book Device Diagnosis Now
            </button>
          </div>
        </div>

        {/* Core Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Card list */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {repairFeatures.map((feat) => {
              const borderAccentClass = feat.accent === 'cyan' 
                ? 'hover:border-cyan-500/50' 
                : feat.accent === 'pink' 
                ? 'hover:border-pink-500/50' 
                : feat.accent === 'purple' 
                ? 'hover:border-purple-500/50' 
                : 'hover:border-indigo-500/50';

              const iconColorClass = feat.accent === 'cyan' 
                ? 'text-cyan-500' 
                : feat.accent === 'pink' 
                ? 'text-pink-500' 
                : feat.accent === 'purple' 
                ? 'text-purple-500' 
                : 'text-indigo-500';

              return (
                <div key={feat.title} className={`p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850 flex flex-col justify-between hover:shadow-xl dark:hover:shadow-cyan-950/20 transition-all duration-300 ${borderAccentClass}`}>
                  <div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl mb-4 w-12 h-12 flex items-center justify-center">
                      <feat.icon className={`w-6 h-6 ${iconColorClass}`} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white font-sans mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      {feat.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                      COOCH BEHAR REPAIR HUB
                    </span>
                    <button 
                      onClick={() => onOpenQuoteWithService(feat.title)}
                      className="text-xs font-bold text-blue-600 dark:text-cyan-400 font-mono hover:underline cursor-pointer"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right highlights list */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-850">
              <h3 className="text-lg font-bold font-display text-slate-800 dark:text-white mb-4">
                Why Softtech Repair Services Differ
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans mb-6">
                Most repair shops inside local markets in West Bengal utilize amateur methods which permanently damage laptop motherboards and key components. We approach hardware repairs under strict electrostatic discharge guidelines with advanced diagnostic tools.
              </p>

              <div className="space-y-4">
                {highlights.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <div className="p-1 rounded-full bg-cyan-100 dark:bg-cyan-950/70 text-cyan-600 dark:text-cyan-400 shrink-0 h-6 w-6 flex items-center justify-center mt-0.5">
                      <CheckCircle size={14} strokeWidth={3} />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Neon Accent banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 border border-cyan-500/25 dark:border-cyan-500/20">
              <h4 className="text-sm font-extrabold text-cyan-500 dark:text-cyan-400 font-mono uppercase">
                SAME-DAY DIAGNOSIS available
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Bring your laptop or desktop system to our Duttson Medical Complex lab, Keshab Road, before 12:00 PM to receive comprehensive diagnostics and fault mapping reports on the same day.
              </p>
              <button
                onClick={() => onOpenQuoteWithService('Same-day Computer Diagnostic')}
                className="mt-4 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 text-white font-bold text-xs rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                Inquire Laptop Checkup
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
