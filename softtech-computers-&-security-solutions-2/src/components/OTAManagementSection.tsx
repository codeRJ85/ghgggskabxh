/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Hotel, CheckCircle, Smartphone, BarChart3, Users, Star, Globe, TrendingUp } from 'lucide-react';

interface OTAManagementSectionProps {
  onOpenQuoteWithService: (serviceName: string) => void;
}

export default function OTAManagementSection({ onOpenQuoteWithService }: OTAManagementSectionProps) {
  const otaPlatforms = [
    { name: 'MakeMyTrip & Goibibo', market: 'Domestic Market Leader' },
    { name: 'Booking.com', market: 'Global Inbound Bookings' },
    { name: 'Agoda', market: 'Asian Hub Travelers' },
    { name: 'Airbnb & Homestays', market: 'Leisure & Boutique Resorts' }
  ];

  const otaCoreServices = [
    {
      title: 'Channel Management Sync',
      desc: 'Instant synchronization of live room availability and inventory across all booking channels simultaneously, preventing double bookings and reservation overrides.',
      icon: TrendingUp,
    },
    {
      title: 'Listing Optimization & SEO',
      desc: 'Upgrading hotel high-resolution images, refining room amenity descriptions, matching platform tags, and structuring property policies to boost organic platform rank.',
      icon: Hotel,
    },
    {
      title: 'Active Availability and Rates Management',
      desc: 'Adjusting dynamic calendar blocks, setting complex seasonal rates, launching dynamic discount codes, and adapting listings to capture local peak weekend travel windows.',
      icon: BarChart3,
    },
    {
      title: 'Review System & Rating Audits',
      desc: 'Custom reputation strategies to gather post-stay guest feedback, draft professional management responses, and elevate ratings on platforms to secure super-host tags.',
      icon: Star,
    }
  ];

  const otaGrowthStats = [
    { value: '35%+', label: 'Avg Booking Growth', icon: TrendingUp },
    { value: '18+', label: 'Local Hotels Partnered', icon: Hotel },
    { value: 'Zero', label: 'Overbooking Incidents', icon: CheckCircle },
    { value: '24/7', label: 'Availability Controls', icon: Globe }
  ];

  return (
    <section id="ota-management" className="py-20 transition-colors duration-300 bg-white dark:bg-slate-900 scroll-mt-10 border-t border-slate-200/50 dark:border-slate-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1 bg-pink-50 dark:bg-pink-950/45 text-pink-600 dark:text-pink-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
              <span>HOSPITALITY GROWTH SOLUTIONS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Hotel &amp; Resort OTA Management Services
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-pink-500 through-purple-500 to-blue-500 rounded-full" />
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Struggling to manage and maintain bookings on online portals? Softtech provides expert OTA listing setup, rate parity control, channel optimization, and booking growth audits for hotels, guest houses, and resorts in North Bengal.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button
              id="ota-quote-top-btn"
              onClick={() => onOpenQuoteWithService('OTA Management')}
              className="px-6 py-3.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-600 hover:scale-105 active:scale-95 text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-pink-500/20 transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Hotel size={18} />
              Book Hotel Listing Audit
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Section details block: 4 Core Services */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otaCoreServices.map((service, index) => (
              <div key={service.title} className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 hover:border-pink-500/50 hover:shadow-lg transition-all duration-300">
                <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-pink-500 rounded-xl mb-4 w-12 h-12 flex items-center justify-center">
                  <service.icon size={22} className="text-pink-500 dark:text-pink-400 font-bold" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-white font-mono uppercase tracking-wider mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Right details box - Platforms supported */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850">
              <h3 className="text-lg font-bold font-display text-slate-800 dark:text-white mb-4">
                Full-Service Platform Coverage
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans mb-6">
                We synchronize properties across leading Online Travel Agencies, maintaining instant calendar updates and optimal rate representation across all dashboards:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {otaPlatforms.map((plat) => (
                  <div key={plat.name} className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-850">
                    <span className="block text-xs font-bold font-mono text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-1 mb-1">
                      {plat.name}
                    </span>
                    <span className="block text-[10px] font-mono font-medium text-pink-500">
                      {plat.market}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-2 gap-4">
              {otaGrowthStats.map((stat, sidx) => (
                <div key={sidx} className="p-4 rounded-xl border border-slate-100 dark:border-slate-850 bg-slate-50 dark:bg-slate-950/40 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-pink-500 mb-1">
                    <stat.icon size={16} />
                    <span className="text-xl sm:text-2xl font-black font-display text-slate-800 dark:text-white">
                      {stat.value}
                    </span>
                  </div>
                  <span className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA action box */}
            <div className="p-6 rounded-2xl bg-gradient-to-tr from-pink-500/5 via-rose-500/5 to-purple-500/5 border border-pink-500/25 dark:border-pink-500/20">
              <h4 className="text-xs font-extrabold text-pink-500 dark:text-pink-400 font-mono uppercase">
                Optimize occupancy levels today
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Connect your homestay, resort, or boutique room slots with Softtech’s dynamic channel integration. We help you transition inventories cleanly into direct revenues.
              </p>
              <button
                id="ota-cta-bottom"
                onClick={() => onOpenQuoteWithService('OTA Management Consulting')}
                className="mt-4 px-4 py-2 bg-gradient-to-r from-pink-500 to-indigo-600 hover:opacity-90 text-white font-bold text-xs rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                Request Free Listing Call
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
