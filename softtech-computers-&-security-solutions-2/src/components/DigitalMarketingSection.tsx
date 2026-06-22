/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Globe, Share2, Megaphone, Target, CheckCircle, Search, Rocket, BarChart } from 'lucide-react';

interface DigitalMarketingSectionProps {
  onOpenQuoteWithService: (serviceName: string) => void;
}

export default function DigitalMarketingSection({ onOpenQuoteWithService }: DigitalMarketingSectionProps) {
  const marketingServices = [
    {
      title: 'Google Business Profile (GBP) Optimization',
      desc: 'Formulate local map rankings to appear on top searches in Cooch Behar. Manage reviews, pin coordinates, citation setups, and localized photos directory.',
      icon: Search,
      badge: 'Local SEO Maps'
    },
    {
      title: 'Meta Ads & Google Ads Campaigns',
      desc: 'Launch hyper-targeted lead generation Facebook, Instagram, and Google Search campaigns with high engagement visuals to boost inquiries and retail walk-ins.',
      icon: Megaphone,
      badge: 'Paid Acquisition'
    },
    {
      title: 'Search Engine Optimization (SEO)',
      desc: 'Improve website technical structure, build high quality local back-links, write targeted local keywords to drive high intent organic search flows 24/7.',
      icon: Globe,
      badge: 'Organic Rank Expansion'
    },
    {
      title: 'Social Media Management & Branding',
      desc: 'Build cohesive, gorgeous Instagram grids, Facebook customer updates, local festival greeting creatives, and promotional copy assets.',
      icon: Share2,
      badge: 'Content & Copywriting'
    }
  ];

  const valueAxioms = [
    { title: 'Local Search Dominance', desc: 'Secure maximum local market visibility for your business names inside West Bengal.' },
    { title: 'Quality Leads Over Clicks', desc: 'Tailor advertising budgets to drive verified incoming phone calls and store visits.' },
    { title: 'Dynamic Conversion Copy', desc: 'Craft high converting ad creatives designed according to local consumer psychology.' },
    { title: 'Transparent Analytical Reports', desc: 'Consistent performance dashboards tracking click costs, click-through-rates, and phone dials.' }
  ];

  return (
    <section id="digital-marketing" className="py-20 transition-colors duration-300 bg-white dark:bg-slate-900 scroll-mt-10 border-t border-slate-200/50 dark:border-slate-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core title structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1 bg-pink-50 dark:bg-pink-950/45 text-pink-600 dark:text-pink-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
              <span>DIGITAL BRAND SCALING & LEAD GENERATION</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Professional Digital Marketing Services
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-pink-500 through-purple-500 to-cyan-500 rounded-full" />
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Accelerate your brick-and-mortar store or hospitality branch. We translate pixel targets into real income, scaling small businesses, hotels, homestays, and local showrooms across Cooch Behar.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button
              id="marketing-quote-top-btn"
              onClick={() => onOpenQuoteWithService('Digital Marketing')}
              className="px-6 py-3.5 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:scale-105 active:scale-95 text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-cyan-500/20 transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Rocket size={18} />
              Acquire Launch Audit
            </button>
          </div>
        </div>

        {/* Services mapping */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Grid column list */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {marketingServices.map((service, idx) => (
              <div key={service.title} className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 hover:border-pink-500/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-pink-500 rounded-xl w-12 h-12 flex items-center justify-center">
                      <service.icon size={22} className="text-pink-500 dark:text-pink-400" />
                    </div>
                    <span className="text-[9px] uppercase font-mono font-bold px-2 py-0.5 rounded tracking-wider bg-pink-100/40 dark:bg-pink-950/40 text-pink-500">
                      {service.badge}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-white mb-2 font-display">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                    {service.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                    ONLINE GROWTH ENGINE
                  </span>
                  <button 
                    onClick={() => onOpenQuoteWithService(service.title)}
                    className="text-xs font-bold text-pink-500 dark:text-pink-450 font-mono hover:underline cursor-pointer"
                  >
                    Discuss
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right hand details list */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850">
              <h3 className="text-lg font-bold font-display text-slate-800 dark:text-white mb-4">
                Transparent Local Scaling
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans mb-6">
                We avoid useless buzzwords. Every campaign, graphic asset, and ad spend strategy is built to target actual conversion calls and trackable physical retail footfalls:
              </p>

              <div className="space-y-4">
                {valueAxioms.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <div className="p-1 rounded-full bg-pink-100 dark:bg-pink-950/70 text-pink-600 dark:text-pink-400 shrink-0 h-6 w-6 flex items-center justify-center mt-0.5">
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

            {/* Accent lead generation block */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-cyan-500/5 border border-pink-500/25 dark:border-pink-500/20">
              <h4 className="text-sm font-extrabold text-pink-500 dark:text-pink-400 font-mono uppercase">
                Claim free local GBP score audit
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Provide your store or hotel business name below. Our marketing team will verify your Google Maps visibility rating, review health indices, and generate a customized profile audit free of charge.
              </p>
              <button
                onClick={() => onOpenQuoteWithService('Free Local GBP Audit')}
                className="mt-4 px-4 py-2 bg-gradient-to-r from-pink-500 to-indigo-600 hover:opacity-90 text-white font-bold text-xs rounded-lg shadow-sm transition-all cursor-pointer"
              >
                Inquire GBP Map Ranking Audit
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
