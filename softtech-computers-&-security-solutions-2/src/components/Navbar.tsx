/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Sun, Moon, Phone, MessageSquare, ShieldCheck, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';
import { Theme } from '../types';
import { useData } from '../context/DataContext';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenEnquiryModal: () => void;
}

export default function Navbar({ theme, onToggleTheme, onOpenEnquiryModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { siteSettings } = useData();

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'CCTV Security', href: '#cctv' },
    { name: 'AMC Plans', href: '#amc' },
    { name: 'Data Recovery', href: '#recovery' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
    { name: 'Admin Portal', href: '#admin' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === '#admin') {
      // Hash change router handles `#admin` automatically
      setIsOpen(false);
      return;
    }
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-colors duration-300 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <a href="#" className="flex-shrink-0 cursor-pointer" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <Logo className="h-10 w-auto" showText={true} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-sm font-semibold tracking-wide text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:glow-cyan transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              id="desktop-theme-toggle"
              onClick={onToggleTheme}
              className="p-2 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors duration-200 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-700" />}
            </button>

            {/* Premium Contact Phone Button */}
            <a
              id="desktop-call-btn"
              href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-lg border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
            >
              <Phone size={16} className="text-blue-500 dark:text-cyan-400 animate-pulse" />
              <span>{siteSettings.phonePrimary}</span>
            </a>

            {/* Pulsing Gradient Quote Button */}
            <button
              id="desktop-quote-btn"
              onClick={onOpenEnquiryModal}
              className="px-5 py-2 text-sm font-bold text-white bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 hover:from-pink-600 hover:to-blue-700 rounded-lg shadow-lg hover:shadow-pink-500/25 dark:hover:shadow-cyan-400/20 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Get Free Quote
            </button>
          </div>

          {/* Mobile responsive triggers */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              id="mobile-theme-toggle"
              onClick={onToggleTheme}
              className="p-2 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors duration-200 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-slate-700" />}
            </button>

            <button
              id="mobile-menu-trigger"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu with motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300"
          >
            <div className="px-4 py-4 space-y-3 shadow-inner">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-3">
                <a
                  id="mobile-call-btn"
                  href={`tel:${siteSettings.phonePrimary.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-white rounded-lg border border-slate-200 dark:border-slate-700 font-bold transition-all text-center"
                >
                  <Phone size={18} className="text-blue-500 dark:text-cyan-400 animate-pulse" />
                  <span>Call: {siteSettings.phonePrimary}</span>
                </a>
                
                <button
                  id="mobile-quote-btn"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenEnquiryModal();
                  }}
                  className="w-full py-3 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 text-white font-bold rounded-lg text-center shadow-lg active:scale-95 transition-all cursor-pointer"
                >
                  Get Free Service Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
