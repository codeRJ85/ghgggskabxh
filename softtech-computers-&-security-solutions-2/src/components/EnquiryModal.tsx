/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { EnquiryFormData } from '../types';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceSelected?: string;
}

export default function EnquiryModal({ isOpen, onClose, serviceSelected }: EnquiryModalProps) {
  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Partial<EnquiryFormData>>({});
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: '',
        phone: '',
        service: serviceSelected || '',
        message: ''
      });
      setFormErrors({});
      setSuccess(false);
    }
  }, [isOpen, serviceSelected]);

  const serviceOptions = [
    'Laptop Repair',
    'Desktop Repair',
    'Computer Repair',
    'AMC Services',
    'Data Recovery',
    'Printer Sales & Support',
    'CCTV Installation',
    'Peripherals & Accessories',
    'Home Tech Support',
    'Business IT Support',
    'OTA Management',
    'Revenue Management',
    'Digital Marketing Services',
    'Other Support Enquiry'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof EnquiryFormData]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errs: Partial<EnquiryFormData> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      errs.phone = 'Please provide your mobile number.';
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) {
      errs.phone = 'Please enter a valid 10-digit phone number (starts with 6-9).';
    }

    if (!formData.service) errs.service = 'Please select a technical service.';
    
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Log the lead details locally
    setTimeout(() => {
      try {
        const storedEnquiries = JSON.parse(localStorage.getItem('stcss_leads') || '[]');
        const updatedEnquiries = [
          ...storedEnquiries,
          { ...formData, timestamp: new Date().toISOString() }
        ];
        localStorage.setItem('stcss_leads', JSON.stringify(updatedEnquiries));
      } catch (err) {
        console.error('Failed to log lead', err);
      }

      setIsSubmitting(false);
      setSuccess(true);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-850 p-6 sm:p-8 shadow-2xl z-10"
          >
            {/* Header Close button */}
            <button
              id="modal-close-btn"
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            {success ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center mx-auto text-white shadow-lg shadow-emerald-500/20">
                  <CheckCircle2 size={26} />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Request Received Successfully!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans max-w-sm mx-auto">
                    Thanks for submitting your service enquiry, <span className="font-bold text-slate-800 dark:text-white">{formData.name}</span>. Our IT specialist will contact you on +91 {formData.phone} shortly.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold rounded-lg shadow-sm cursor-pointer"
                  >
                    Close Sheet
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 pt-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                  Request Free Service Quote
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                  Register your repair request. Our certified engineers on Keshab Road will follow up with price estimates and appointment schedules.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4 pt-2" noValidate>
                  
                  {/* Name Input */}
                  <div className="space-y-1">
                    <label htmlFor="modal-name" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider font-mono">
                      Your Name <span className="text-pink-500">*</span>
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Priyan Sen"
                      className={`w-full px-4.5 py-3 rounded-lg border text-sm bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-blue-500 dark:focus:border-cyan-500 transition-all ${
                        formErrors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                    {formErrors.name && (
                      <span className="flex items-center gap-1 text-[11px] text-red-500 mt-1 font-medium font-mono">
                        <AlertCircle size={12} /> {formErrors.name}
                      </span>
                    )}
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-1">
                    <label htmlFor="modal-phone" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider font-mono">
                      Mobile Number <span className="text-pink-500">*</span>
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 7319088749"
                      maxLength={10}
                      className={`w-full px-4.5 py-3 rounded-lg border text-sm bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-blue-500 dark:focus:border-cyan-500 transition-all ${
                        formErrors.phone ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                    {formErrors.phone && (
                      <span className="flex items-center gap-1 text-[11px] text-red-500 mt-1 font-medium font-mono">
                        <AlertCircle size={12} /> {formErrors.phone}
                      </span>
                    )}
                  </div>

                  {/* Service Input */}
                  <div className="space-y-1">
                    <label htmlFor="modal-service" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider font-mono">
                      Service Required <span className="text-pink-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="modal-service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className={`w-full px-4.5 py-3 rounded-lg border text-sm appearance-none bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-blue-500 dark:focus:border-cyan-500 transition-all cursor-pointer ${
                          formErrors.service ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <option value="">Select Technical Field</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                        </svg>
                      </div>
                    </div>
                    {formErrors.service && (
                      <span className="flex items-center gap-1 text-[11px] text-red-500 mt-1 font-medium font-mono">
                        <AlertCircle size={12} /> {formErrors.service}
                      </span>
                    )}
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1">
                    <label htmlFor="modal-message" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider font-mono">
                      Describe Issue / Laptop Model (Optional)
                    </label>
                    <textarea
                      id="modal-message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="e.g. Dell Inspiron charging hinge is broken, require repair estimates."
                      className="w-full px-4.5 py-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-blue-500 dark:focus:border-cyan-500 transition-all font-sans resize-none"
                    />
                  </div>

                  {/* Submit buttons */}
                  <div className="pt-2 flex gap-3">
                    <button
                      id="modal-cancel-btn"
                      type="button"
                      onClick={onClose}
                      className="flex-1 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-700 dark:text-slate-350 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer text-center"
                    >
                      Cancel
                    </button>
                    <button
                      id="modal-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-3 text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 shadow-md hover:scale-[1.01] hover:glow-pink active:scale-95 disabled:opacity-50 transition-all duration-200 text-xs sm:text-sm font-bold rounded-xl cursor-pointer text-center flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-1">
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Saving...
                        </span>
                      ) : (
                        <>
                          <Send size={14} />
                          <span>Get Service Support</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
