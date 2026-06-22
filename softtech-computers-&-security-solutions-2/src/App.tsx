/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import CCTVSection from './components/CCTVSection';
import AMCSection from './components/AMCSection';
import DataRecovery from './components/DataRecovery';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import ComputerRepairSection from './components/ComputerRepairSection';
import OTAManagementSection from './components/OTAManagementSection';
import RevenueManagementSection from './components/RevenueManagementSection';
import DigitalMarketingSection from './components/DigitalMarketingSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactAndEnquiry from './components/ContactAndEnquiry';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import EnquiryModal from './components/EnquiryModal';
import { Theme } from './types';

// CMS Context & Admin Integration
import { DataProvider, useData } from './context/DataContext';
import AdminConsole from './components/AdminConsole';
import { BookOpen, Calendar, ChevronRight, ArrowLeft, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

function AppContent() {
  const { siteSettings, blogs, pages, themeConfig } = useData();

  // Unified Theme state
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const persisted = localStorage.getItem('stcss_theme');
      if (persisted === 'light' || persisted === 'dark') {
        return persisted;
      }
    } catch (e) {
      console.warn('LocalStorage blocked', e);
    }
    return 'dark'; // Cool dark tech default
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalService, setModalService] = useState<string>('');
  const [contactService, setContactService] = useState<string>('');

  // Routing State based on URL Hash
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
      // Scroll to top on page switches
      if (window.location.hash.startsWith('#blog/') || window.location.hash.startsWith('#page/') || window.location.hash === '#admin') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync dark HTML body classes
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('stcss_theme', theme);
    } catch (e) {
      console.warn('LocalStorage write blocked', e);
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenModalWithService = (serviceName: string) => {
    setModalService(serviceName);
    setIsModalOpen(true);
  };

  const handleScrollToContactFormWithService = (serviceName: string) => {
    setContactService(serviceName);
    // If not on homepage, switch hash back to home, then scroll
    if (window.location.hash.startsWith('#blog/') || window.location.hash.startsWith('#page/')) {
      window.location.hash = '#contact';
    } else {
      const element = document.querySelector('#contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleBackToSite = () => {
    window.location.hash = '';
  };

  // =========================================================
  // VIEW ENGINE: ADMIN CONSOLE
  // =========================================================
  if (currentHash === '#admin' || currentHash === '#/admin') {
    return <AdminConsole onBackToSite={handleBackToSite} />;
  }

  // =========================================================
  // VIEW ENGINE: SINGLE BLOG PAGE
  // =========================================================
  if (currentHash.startsWith('#blog/')) {
    const slug = currentHash.replace('#blog/', '');
    const activeBlog = blogs.find((b) => b.slug === slug);

    if (activeBlog) {
      return (
        <div className="min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300 font-sans">
          <Navbar 
            theme={theme} 
            onToggleTheme={handleToggleTheme} 
            onOpenEnquiryModal={() => handleOpenModalWithService('Other Support Enquiry')} 
          />
          
          <main className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
            <button
              onClick={handleBackToSite}
              className="mb-8 flex items-center gap-2 text-xs font-mono font-bold text-blue-600 dark:text-cyan-400 hover:opacity-80 transition cursor-pointer"
            >
              <ArrowLeft size={14} /> Back to tech support hub
            </button>

            <article className="space-y-6">
              <span className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-500 rounded-full text-xs font-mono font-bold uppercase tracking-wider">
                {activeBlog.category}
              </span>
              
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                {activeBlog.title}
              </h1>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-500 pb-6 border-b border-slate-200 dark:border-slate-850">
                <span className="flex items-center gap-1">
                  <Calendar size={14} /> Published: {activeBlog.createdDate}
                </span>
                <span>•</span>
                <span>Verified technical post</span>
              </div>

              {activeBlog.featuredImage && (
                <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
                  <img
                    src={activeBlog.featuredImage}
                    alt={activeBlog.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* RENDER HTML CONTENT DYNAMICALLY */}
              <div 
                className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-4"
                dangerouslySetInnerHTML={{ __html: activeBlog.content }}
              />

              {activeBlog.tags && activeBlog.tags.length > 0 && (
                <div className="pt-6 border-t border-slate-200 dark:border-slate-850 flex flex-wrap gap-2">
                  {activeBlog.tags.map((tg) => (
                    <span key={tg} className="text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 px-2.5 py-1 rounded">
                      #{tg}
                    </span>
                  ))}
                </div>
              )}
            </article>

            {/* SEPARATE BLOG CTA ENQUIRY CONVERSION BOX */}
            <div className="mt-12 p-6 sm:p-8 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-slate-50 to-cyan-50/20 dark:from-slate-900 dark:to-cyan-950/20 shadow-xl space-y-4">
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
                Facing motherboard shorts or CCTV system configuration failure?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                Our in-house IT engineers are available right now for telephone consultations or diagnostics callouts in Cooch Behar & surrounding areas.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => handleScrollToContactFormWithService(`${activeBlog.category} Support`)}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs rounded-lg shadow-md hover:scale-102 transition cursor-pointer"
                >
                  Book Instant Onsite Consultation
                </button>
                <a
                  href={`tel:${siteSettings.phonePrimary}`}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-800 dark:text-white font-bold text-xs rounded-lg transition text-center"
                >
                  Call Lab Now
                </a>
              </div>
            </div>
          </main>

          <Footer />
          <FloatingButtons />
        </div>
      );
    }
  }

  // =========================================================
  // VIEW ENGINE: CUSTOM DYNAMIC PAGES BUILDER
  // =========================================================
  if (currentHash.startsWith('#page/')) {
    const slug = currentHash.replace('#page/', '');
    const activePage = pages.find((p) => p.slug === slug);

    if (activePage) {
      return (
        <div className="min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300 font-sans">
          <Navbar 
            theme={theme} 
            onToggleTheme={handleToggleTheme} 
            onOpenEnquiryModal={() => handleOpenModalWithService('Other Support Enquiry')} 
          />
          
          {/* Header Banner */}
          {activePage.bannerImage && (
            <div className="h-48 sm:h-64 relative overflow-hidden bg-slate-900">
              <div className="absolute inset-0 bg-black/60 z-10" />
              <img
                src={activePage.bannerImage}
                alt={activePage.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-6 sm:bottom-8 z-20 max-w-4xl mx-auto px-4">
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {activePage.title}
                </h1>
              </div>
            </div>
          )}

          <main className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
            <button
              onClick={handleBackToSite}
              className="mb-8 flex items-center gap-2 text-xs font-mono font-bold text-blue-600 dark:text-cyan-400 hover:opacity-80 transition cursor-pointer"
            >
              <ArrowLeft size={14} /> Return to homepage
            </button>

            {!activePage.bannerImage && (
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-8">
                {activePage.title}
              </h1>
            )}

            {/* RENDER DYNAMIC HTML CONTENT */}
            <div 
              className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{ __html: activePage.content }}
            />

            {activePage.seoKeywords && (
              <div className="pt-8 border-t border-slate-200 dark:border-slate-850 mt-12 text-[10px] font-mono text-slate-500">
                <span>INDEX METIC LABELS: {activePage.seoKeywords}</span>
              </div>
            )}
          </main>

          <Footer />
          <FloatingButtons />
        </div>
      );
    }
  }

  // =========================================================
  // VIEW ENGINE: LIVE HOMEPAGE PORTFOLIO
  // =========================================================
  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-900 dark:selection:bg-cyan-500/20 dark:selection:text-cyan-200">
      
      {/* Sticky Header Glassmorphism Navigation */}
      <Navbar 
        theme={theme} 
        onToggleTheme={handleToggleTheme} 
        onOpenEnquiryModal={() => handleOpenModalWithService('Other Support Enquiry')} 
      />

      {/* Main Container Assembly representing different pages/sections */}
      <main>
        {/* 1. Hero Landing Block */}
        <Hero onOpenQuote={() => handleOpenModalWithService('General System Servicing')} />

        {/* 2. Services Section: scrolling to the Contact form with pre-filled service dropdown */}
        <Services onOpenQuoteWithService={handleScrollToContactFormWithService} />

        {/* 3. Corporate narrative About section */}
        <About />

        {/* 4. Why Choose Us highlights */}
        <WhyChooseUs />

        {/* 5. Computer Repair section */}
        <ComputerRepairSection onOpenQuoteWithService={handleOpenModalWithService} />

        {/* 6. AMC Service Terms for commercial B2B protection */}
        <AMCSection onOpenQuoteWithService={handleScrollToContactFormWithService} />

        {/* 7. CCTV Section */}
        <CCTVSection onOpenQuoteWithService={handleOpenModalWithService} />

        {/* 8. Cleanroom Data rescue diagnostics */}
        <DataRecovery onOpenQuoteWithService={handleOpenModalWithService} />

        {/* 9. OTA Management section */}
        <OTAManagementSection onOpenQuoteWithService={handleOpenModalWithService} />

        {/* 10. Revenue Management section */}
        <RevenueManagementSection onOpenQuoteWithService={handleOpenModalWithService} />

        {/* 11. Digital Marketing section */}
        <DigitalMarketingSection onOpenQuoteWithService={handleOpenModalWithService} />

        {/* 12. Testimonials section */}
        <TestimonialsSection />

        {/* 13. ACTIVE BLOGS CATALOG / DIRECTORY (PORTFOLIO FEED FOR SEO INTEGRATION) */}
        {blogs.filter((b) => b.status === 'published').length > 0 && (
          <section id="blog-feed" className="py-20 transition-colors duration-300 bg-slate-50 dark:bg-slate-950 scroll-mt-10 border-t border-slate-200/50 dark:border-slate-900/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1 bg-cyan-500/10 text-cyan-500 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
                    <BookOpen size={12} />
                    <span>STCSS Technical Insights</span>
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Maintenance Guides &amp; Tech Updates
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  Written by certified Cooch Behar IT engineers
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.filter((b) => b.status === 'published').slice(0, 3).map((post) => (
                  <article 
                    key={post.id}
                    className="p-5 rounded-2xl border border-slate-200/60 dark:border-slate-850 bg-white dark:bg-slate-900 hover:scale-[1.01] hover:border-cyan-500/30 hover:shadow-xl dark:hover:shadow-cyan-500/5 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {post.featuredImage && (
                        <div className="aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-100 dark:border-slate-800">
                          <img
                            src={post.featuredImage}
                            alt={post.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-pink-500 bg-pink-500/5 dark:bg-pink-500/10 px-2 py-0.5 rounded">
                          {post.category}
                        </span>
                        <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-950 dark:text-white leading-snug line-clamp-2">
                          <a href={`#blog/${post.slug}`} className="hover:text-blue-600 dark:hover:text-cyan-400">
                            {post.title}
                          </a>
                        </h3>
                        <div className="text-[11px] font-mono text-slate-500">
                          Date: {post.createdDate}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-850">
                      <a
                        href={`#blog/${post.slug}`}
                        className="text-xs font-bold font-mono text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
                      >
                        Read Tech Guide <ChevronRight size={14} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>

            </div>
          </section>
        )}

        {/* 14. Conversion Contact Section, Maps Embed & Inline Enquiry Form Sheet */}
        <ContactAndEnquiry 
          preselectedService={contactService} 
          onClearPreselectedService={() => setContactService('')} 
        />
      </main>

      {/* 10. SEO optimized local footer */}
      <Footer />

      {/* 11. Desktop + Mobile Floating Action Buttons */}
      <FloatingButtons />

      {/* 12. Triggerable pop-over Service Enquiry modal */}
      <EnquiryModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        serviceSelected={modalService} 
      />

    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}
