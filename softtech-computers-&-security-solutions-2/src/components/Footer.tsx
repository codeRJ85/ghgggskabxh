/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Mail, Phone, MapPin, Building, Globe, Lock } from 'lucide-react';
import Logo from './Logo';
import { useData } from '../context/DataContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { siteSettings, pages, seoSettings } = useData();

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const seoKeywordsRaw = seoSettings.keywords || 'computer repair in Cooch Behar, laptop repair in Cooch Behar, desktop repair Cooch Behar, CCTV installation in Cooch Behar, data recovery Cooch Behar, computer AMC services Cooch Behar, printer support Cooch Behar';
  const seoKeywords = seoKeywordsRaw.split(',').map(s => s.trim()).filter(Boolean);

  return (
    <footer className="transition-colors duration-300 bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-850 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer directory grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-200 dark:border-slate-850">
          
          {/* Logo brand grid */}
          <div className="md:col-span-4 space-y-4">
            <a href="#" onClick={handleScrollToTop} className="inline-block cursor-pointer">
              <Logo className="h-10 w-auto" showText={true} />
            </a>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans mt-3">
              {siteSettings.footerDescription || "Softtech Computers & Security Solutions is West Bengal's trusted technician lab for laptop motherboard servicing, corporate Annual Maintenance Contracts (AMC), server installations, cleanroom file recovery, and professional CCTV configurations."}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-1 text-[10px] sm:text-xs font-mono font-bold dark:text-cyan-400 text-blue-600">
                <ShieldCheck size={14} />
                <span>CERTIFIED IT ENGINEERS</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] sm:text-xs font-mono font-bold text-pink-500">
                <ShieldCheck size={14} />
                <span>LICENSED SECURITY OPERATORS</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white font-mono">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold">
              <li>
                <a href="#services" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                  Repair &amp; Servicing
                </a>
              </li>
              <li>
                <a href="#cctv" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                  CCTV Camera Setups
                </a>
              </li>
              <li>
                <a href="#amc" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                  B2B AMC Contracts
                </a>
              </li>
              <li>
                <a href="#recovery" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                  Data File Salvaging
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                  Our Corporate Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Dynamic Builder Pages Segment */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white font-mono">
              Custom Info Pages
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold">
              {pages.map((pg) => (
                <li key={pg.id}>
                  <a href={`#page/${pg.slug}`} className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors block text-slate-500 dark:text-slate-400 truncate">
                    {pg.title}
                  </a>
                </li>
              ))}
              {pages.length === 0 && (
                <li className="text-xs text-slate-400 italic">No custom pages</li>
              )}
            </ul>
          </div>

          {/* Working hours details */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white font-mono">
              Laboratory Hours
            </h4>
            <div className="text-xs sm:text-sm space-y-2 text-slate-500 dark:text-slate-400 font-sans">
              <div className="flex justify-between border-b border-slate-200/50 dark:border-slate-850 pb-1.5">
                <span>Monday - Saturday</span>
                <span className="font-bold text-slate-805 dark:text-slate-200">10:00 AM - 08:30 PM</span>
              </div>
              <div className="flex justify-between border-b border-slate-200/50 dark:border-slate-850 pb-1.5">
                <span>Sunday</span>
                <span className="font-bold text-pink-500">Service Callouts Only</span>
              </div>
              
              <div className="p-3 bg-white/40 dark:bg-slate-900/40 rounded-lg border border-slate-200/50 dark:border-slate-800 flex gap-2.5 items-center mt-3 text-slate-400">
                <Globe size={16} className="text-blue-500 dark:text-cyan-400 shrink-0" />
                <span className="text-[10px] leading-snug">
                  Providing verified onsite deployments in Cooch Behar, Alipurduar, and surrounding West Bengal regions.
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Brand target keywords blocks as footer details (meets strict SEO criteria) */}
        <div className="py-6 border-b border-slate-200 dark:border-slate-850">
          <span className="block text-[10px] uppercase font-mono font-black tracking-widest text-slate-400 dark:text-slate-500 mb-3 text-center sm:text-left">
            Target Service Corridors (West Bengal)
          </span>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {seoKeywords.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-semibold tracking-wide font-mono bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 dark:text-slate-400 text-slate-600 px-3 py-1 rounded-md"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Copy guidelines section */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <p className="text-center sm:text-left">
            &copy; {currentYear} Softtech Computers &amp; Security Solutions. All Rights Reserved.
          </p>
          <div className="flex gap-4 items-center">
            <a href="#admin" className="text-slate-400 hover:text-cyan-400 flex items-center gap-1">
              <Lock size={12} /> System Admin Gate
            </a>
            <span>-</span>
            <span>Security Audited</span>
            <span>-</span>
            <span>Developed in Cooch Behar</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
