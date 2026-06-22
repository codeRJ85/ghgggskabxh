/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Laptop, 
  Monitor, 
  ShieldCheck, 
  Database, 
  Printer, 
  Video, 
  Keyboard, 
  Building, 
  Home, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { Service } from '../types';
import { useData } from '../context/DataContext';

interface ServicesProps {
  onOpenQuoteWithService: (serviceName: string) => void;
}

export default function Services({ onOpenQuoteWithService }: ServicesProps) {
  const { services: cmsServices, siteSettings } = useData();

  const defaultServices: Service[] = [
    {
      id: 'laptop-repair',
      title: 'Laptop Repair',
      iconName: 'Laptop',
      description: 'Expert diagnostics and repair for all brands. Chip level troubleshooting, screen, battery, and keyboard replacements, hinge alignment, and motherboard servicing.',
    },
    {
      id: 'desktop-repair',
      title: 'Desktop Repair',
      iconName: 'Monitor',
      description: 'Complete hardware diagnostics, customization, operating system installation, performance optimizations, RAM/SSD upgrades, and virus/malware cleanup solutions.',
    },
    {
      id: 'amc-services',
      title: 'Computer AMC Services',
      iconName: 'ShieldCheck',
      description: 'Proactive Annual Maintenance Contracts (AMC) for schools, colleges, offices, retail shops, and businesses, ensuring minimum downtime and instant breakdown support.',
    },
    {
      id: 'data-recovery',
      title: 'Data Recovery',
      iconName: 'Database',
      description: 'Advanced logical and physical file recovery from formatted, crashed, or corrupted hard drives, SSDs, flash drives, pen drives, memory cards, and servers.',
    },
    {
      id: 'printer-support',
      title: 'Printer Sales & Support',
      iconName: 'Printer',
      description: 'Reliable repair, servicing, installation and cartridge refilling support for HP, Canon, Epson, Brother, and other leading printer brands.',
    },
    {
      id: 'cctv-installation',
      title: 'CCTV Installation',
      iconName: 'Video',
      description: 'High-definition analog and IP camera setups, DVR/NVR alignment, configuration for live remote mobile viewing, and routine security surveillance checkups.',
    },
    {
      id: 'peripherals-accessories',
      title: 'Peripherals & Accessories',
      iconName: 'Keyboard',
      description: 'Premium computer components, keyboards, gaming mouse setups, routers, external hard disks, antivirus software licenses, and motherboard parts.',
    },
    {
      id: 'business-it-support',
      title: 'Business IT Support',
      iconName: 'Building',
      description: 'Full-service corporate IT management, network cabling, server setups, LAN networking configurations, hardware audits, and security systems.',
    },
    {
      id: 'home-tech-support',
      title: 'Home Tech Support',
      iconName: 'Home',
      description: 'Onsite home repair checkups, Wi-Fi router configuring, device setups, backup controls, and technical support directly at your doorstep in Cooch Behar.',
    },
  ];

  const services = cmsServices && cmsServices.length > 0 ? cmsServices : defaultServices;

  // Helper to map string icon names to Lucide elements
  const renderIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-blue-600 dark:text-cyan-400 group-hover:scale-110 transition-transform duration-300" };
    switch (iconName) {
      case 'Laptop': return <Laptop {...props} />;
      case 'Monitor': return <Monitor {...props} />;
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      case 'Database': return <Database {...props} />;
      case 'Printer': return <Printer {...props} />;
      case 'Video': return <Video {...props} />;
      case 'Keyboard': return <Keyboard {...props} />;
      case 'Building': return <Building {...props} />;
      case 'Home': return <Home {...props} />;
      default: return <Laptop {...props} />;
    }
  };

  return (
    <section id="services" className="py-20 transition-colors duration-300 bg-white dark:bg-slate-900 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title with Custom Accent Bars */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
            <span>OUR COMPUTER &amp; SECURITY SERVICES</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Professional Technology &amp; CCTV Solutions
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            From basic laptops, computer repairs, to corporate Annual Maintenance Contracts and surveillance setup, Softtech Computers provides certified support in Cooch Behar.
          </p>
        </div>

        {/* Services Bento-like Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group flex flex-col justify-between p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 hover:border-blue-500/50 dark:hover:border-cyan-500/50 shadow-sm hover:shadow-xl dark:shadow-slate-950/10 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                {/* Floating Top Icon Grid */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-sm group-hover:glow-cyan transition-all duration-300">
                    {renderIcon(service.iconName)}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-cyan-400 mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Action Button trigger to form */}
              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  id={`service-enquire-${service.id}`}
                  onClick={() => onOpenQuoteWithService(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-cyan-400 hover:text-pink-500 transition-colors group/btn cursor-pointer"
                >
                  Book Instant Service 
                  <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
                <span className="text-[10px] font-mono bg-slate-200/70 dark:bg-slate-900/80 px-2 py-0.5 rounded text-slate-500 dark:text-slate-400 font-medium">
                  Cooch Behar Support
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Call banner for instant help */}
        <div className="mt-16 p-6 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-lg glow-blue flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="text-white font-display text-lg sm:text-xl font-bold">
              Need urgent device servicing or quick troubleshooting?
            </h4>
            <p className="text-blue-100/90 text-xs sm:text-sm">
              We provide same-day diagnostics, pickup, and delivery across Cooch Behar areas.
            </p>
          </div>
          <div className="flex gap-4 shrink-0 w-full md:w-auto">
            <a
              id="services-call-banner"
              href="tel:+917319088749"
              className="flex-1 md:flex-initial text-center px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-blue-600 font-bold text-sm transition-all"
            >
              Call Specialist
            </a>
            <button
              id="services-quote-banner"
              onClick={() => onOpenQuoteWithService('Immediate Emergency Servicing')}
              className="flex-1 md:flex-initial text-center px-5 py-3 rounded-xl bg-slate-900/40 hover:bg-slate-900/60 text-white border border-white/20 font-bold text-sm transition-all cursor-pointer"
            >
              Get Free Quote
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
