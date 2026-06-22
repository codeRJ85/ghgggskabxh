/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Database, HardDrive, ShieldCheck, HeartCrack, AlertCircle, Zap } from 'lucide-react';

interface DataRecoveryProps {
  onOpenQuoteWithService: (serviceName: string) => void;
}

export default function DataRecovery({ onOpenQuoteWithService }: DataRecoveryProps) {
  const steps = [
    { name: '1. Secure Extraction', desc: 'Secure evaluation of the sector damage using read-only logic controllers.' },
    { name: '2. Raw Diagnostics', desc: 'Deconstruction of file indexes and system partitions for damage calculation.' },
    { name: '3. Data Safeguard', desc: 'Secure delivery of backup folders to your choice of encrypted storage.' }
  ];

  return (
    <section id="recovery" className="py-20 transition-colors duration-300 bg-slate-50 dark:bg-slate-950 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left panel copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-1 bg-cyan-100/55 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
              <span>CRITICAL INFRASTRUCTURE RECOVERY</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Lost Important Data? We Can Help.
            </h2>
            <div className="h-1.5 w-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
            
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              No matter what caused your data loss, the experts at Softtech Computers can help retrieve it. We support professional file extraction across a wide variety of storage models:
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl border border-slate-200/50 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                <HardDrive className="text-blue-500 dark:text-cyan-400" size={24} />
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-200 font-sans">Hard Drives (HDD)</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">Crashed heads, partition losses, electrical surges.</p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/50 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                <Database className="text-pink-500" size={24} />
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-200 font-sans">Solid State Drives (SSD)</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">Controller failures, sector decay, flash errors.</p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/50 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                <Zap className="text-amber-500" size={24} />
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-200 font-sans">Removable Drives</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">Pen drives, external blocks, micro-SD cards, camera storage.</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/80 p-4 rounded-xl bg-blue-50/20 dark:bg-slate-900/40 border border-blue-500/10 flex gap-3.5">
              <ShieldCheck className="text-emerald-500 shrink-0 mt-0.5" size={20} />
              <div>
                <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 font-sans uppercase">Complete Confidentiality Guarantee</h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  We guarantee 100% security for corporate archives, personal image libraries, financial records, and databases. File evaluations and data recovery operations are carried out in-house with full offline isolated setups.
                </p>
              </div>
            </div>

          </motion.div>

          {/* Right panel visual details card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="p-6 rounded-2xl border border-cyan-200/50 dark:border-cyan-900/60 bg-gradient-to-br from-white to-cyan-50/20 dark:from-slate-900 dark:to-cyan-950/20 shadow-xl space-y-6">
              
              <div className="flex gap-2.5 items-center text-red-500">
                <AlertCircle size={20} className="animate-bounce" />
                <span className="text-xs uppercase font-mono font-bold tracking-widest bg-red-500/10 dark:bg-red-500/15 px-2 py-0.5 rounded">
                  DATA RECOVERY CODE OF SAFETY
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold text-slate-800 dark:text-white">
                  Stop! Avoid Writing New Files If Your Disk Crashed.
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                  The more custom apps or files you download or modify on a damaged storage device, the higher the risk of overwriting the remaining salvageable directory nodes. Turn off the device and bring it to our lab near NBSTC immediately.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-extrabold uppercase font-mono text-slate-500 dark:text-slate-400">
                  OUR SALVAGE PROCESS
                </h4>
                <div className="space-y-3">
                  {steps.map((st) => (
                    <div key={st.name}>
                      <span className="block text-xs font-bold dark:text-cyan-400 text-blue-600 font-mono">{st.name}</span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">{st.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                id="recovery-request-btn"
                onClick={() => onOpenQuoteWithService('Data Recovery')}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-cyan-400/20 active:scale-95 transition-all cursor-pointer text-center"
              >
                Request Free Data Appraisal
              </button>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
