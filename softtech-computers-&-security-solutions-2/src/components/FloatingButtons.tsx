/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingButtons() {
  const whatsappUrl = "https://wa.me/917319088749?text=Hi%20Softtech%20Computers%2C%20I%20would%20like%20to%20enquire%20about%20your%20IT%20and%20CCTV%20services.";

  return (
    <div className="fixed bottom-6 right-6 z-45 flex flex-col gap-3 pointer-events-none">
      
      {/* 1. Floating WhatsApp Button */}
      <motion.a
        id="fab-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:shadow-emerald-500/30 transition-shadow group relative cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute right-16 px-2 py-1 bg-slate-900 text-white text-xs font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md tracking-wider">
          WhatsApp Now
        </span>
        <span className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-25" />
        <MessageCircle size={28} />
      </motion.a>

      {/* 2. Floating Phone Dialer Button */}
      <motion.a
        id="fab-call"
        href="tel:+917319088749"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto flex items-center justify-center w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl hover:shadow-blue-500/30 transition-shadow group relative cursor-pointer"
        aria-label="Call Now"
      >
        <span className="absolute right-16 px-2 py-1 bg-slate-900 text-white text-xs font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md tracking-wider">
          Call Now
        </span>
        <span className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-25" />
        <Phone size={24} className="animate-pulse" />
      </motion.a>

    </div>
  );
}
