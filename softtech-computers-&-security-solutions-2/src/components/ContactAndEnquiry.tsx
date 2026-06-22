/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle, FileSpreadsheet } from 'lucide-react';
import { EnquiryFormData } from '../types';
import { useData } from '../context/DataContext';

interface ContactAndEnquiryProps {
  preselectedService?: string;
  onClearPreselectedService?: () => void;
}

export default function ContactAndEnquiry({ preselectedService, onClearPreselectedService }: ContactAndEnquiryProps) {
  const { siteSettings, addEnquiryItem } = useData();
  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Partial<EnquiryFormData>>({});
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Synchronize preselected service from actions/clicks across the page
  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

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

  const validateForm = () => {
    const errors: Partial<EnquiryFormData> = {};
    if (!formData.name.trim()) errors.name = 'Please enter your path name.';
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      errors.phone = 'Please provide a valid phone number.';
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) {
      errors.phone = 'Please enter a valid 10-digit phone number (starts with 6-9).';
    }

    if (!formData.service) errors.service = 'Please select a service required.';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    
    setTimeout(() => {
      try {
        addEnquiryItem({
          name: formData.name,
          phone: formData.phone,
          service: formData.service,
          message: formData.message || ''
        });
      } catch (err) {
        console.error('Failed to log lead with unified context', err);
      }

      setSubmitting(false);
      setIsSubmitSuccess(true);
      
      // Reset after submission success
      setFormData({
        name: '',
        phone: '',
        service: '',
        message: ''
      });
      
      if (onClearPreselectedService) {
        onClearPreselectedService();
      }
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 transition-colors duration-300 bg-white dark:bg-slate-900 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 text-xs px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Connect With Our Tech Experts
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            Have a question or need instant laptop servicing in Cooch Behar? Fill the enquiry sheet below or call us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left panel: Contact Details & Interactive Embedded Map */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-6">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Softtech Computers &amp; Security Solutions
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                Visit our physical showroom and chip-level technical repair laboratory for personal diagnostics and consultation.
              </p>

              {/* Verified Contact Details Blocks */}
              <div className="space-y-4">
                
                {/* Phones */}
                <div className="flex gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-500/25 dark:hover:border-cyan-500/25 transition-all">
                  <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-950/70 text-blue-600 dark:text-cyan-400 shrink-0 h-11 w-11 flex items-center justify-center">
                    <Phone size={18} />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase tracking-wider font-mono font-bold text-slate-400 dark:text-slate-500">PHONE DIALERS</span>
                    <a href="tel:+917319088749" className="block text-sm sm:text-base font-extrabold text-slate-800 dark:text-white hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                      +91 7319088749
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-500/25 dark:hover:border-cyan-500/25 transition-all">
                  <div className="p-3 rounded-lg bg-pink-100 dark:bg-pink-950/50 text-pink-500 shrink-0 h-11 w-11 flex items-center justify-center">
                    <Mail size={18} />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase tracking-wider font-mono font-bold text-slate-400 dark:text-slate-500">EMAIL SUPPORT</span>
                    <a href="mailto:stcss.cob@gmail.com" className="block text-sm sm:text-base font-extrabold text-slate-800 dark:text-white hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                      stcss.cob@gmail.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-blue-500/25 dark:hover:border-cyan-500/25 transition-all">
                  <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 shrink-0 h-11 w-11 flex items-center justify-center">
                    <MapPin size={18} />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase tracking-wider font-mono font-bold text-slate-400 dark:text-slate-500">PHYSICAL LAB ADDRESS</span>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-relaxed font-sans">
                      2nd Floor, Duttson Medical Complex, Keshab Road, near NBSTC Bus Terminus, Cooch Behar, West Bengal 736101
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Google Map Box Element with Embed */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-850 shadow-lg bg-slate-100 dark:bg-slate-950">
              <div className="p-4 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center flex-wrap gap-2">
                <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                  📍 GOOGLE MAPS LOCATION
                </span>
                <a
                  href="https://share.google/hfc6OzPiBLGWUGVgF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Open in Google Maps
                </a>
              </div>
              <div className="w-full h-64 relative">
                {/* Embed pattern based on local coordinate location */}
                <iframe
                  id="google-maps-iframe"
                  src="https://maps.google.com/maps?q=Softtech%20Computers%20and%2520Security%2520Solutions,%2520Keshab%2520Road,%2520near%2520NBSTC%2520Bus%2520Terminus,%2520Cooch%2520Behar,%2520West%2520Bengal%2520736101&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Softtech Computers &amp; Security Solutions Office Layout"
                ></iframe>
              </div>
            </div>

          </div>

          {/* Right panel: Core high converting Enquiry Form sheet */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 shadow-xl backdrop-blur-md">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight mb-2">
                Schedule Service &amp; Quote
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                Send your technical issue to our engineers. We will get in touch with diagnostic details and a cost assessment.
              </p>

              {/* Form trigger submission */}
              {isSubmitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-4"
                >
                  <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center mx-auto text-white shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 size={24} />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white font-sans">
                      Enquiry Sheet Saved Successfully!
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                      Thank you for contacting Softtech Computers. Our expert technicans are logging your request and will call you on your phone number within 30-60 minutes.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitSuccess(false)}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-lg shadow-sm transition-colors cursor-pointer"
                  >
                    Submit Another Service Request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-name" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider font-mono">
                      Your Name <span className="text-pink-500">*</span>
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Rahul Sen"
                      className={`w-full px-4 py-3 rounded-lg border text-sm font-sans bg-white dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:border-blue-500 dark:focus:border-cyan-500 transition-all ${
                        formErrors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                    {formErrors.name && (
                      <span className="flex items-center gap-1 text-[11px] text-red-500 mt-1 font-medium font-mono">
                        <AlertCircle size={12} /> {formErrors.name}
                      </span>
                    )}
                  </div>

                  {/* Phone Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-phone" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider font-mono">
                      Mobile Number <span className="text-pink-500">*</span>
                    </label>
                    <input
                      id="form-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 7319088749"
                      maxLength={10}
                      className={`w-full px-4 py-3 rounded-lg border text-sm font-sans bg-white dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:border-blue-500 dark:focus:border-cyan-500 transition-all ${
                        formErrors.phone ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                    {formErrors.phone && (
                      <span className="flex items-center gap-1 text-[11px] text-red-500 mt-1 font-medium font-mono">
                        <AlertCircle size={12} /> {formErrors.phone}
                      </span>
                    )}
                  </div>

                  {/* Service dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-service" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider font-mono">
                      Service Required <span className="text-pink-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="form-service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-lg border text-sm font-sans appearance-none bg-white dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:border-blue-500 dark:focus:border-cyan-500 transition-all cursor-pointer ${
                          formErrors.service ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <option value="">Select Service / Repair Mode</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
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

                  {/* Message field */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-message" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider font-mono">
                      Message / Describe Problem (Optional)
                    </label>
                    <textarea
                      id="form-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Describe your device issue (e.g., Laptop motherboard not charging, Canon printer ink replacement issues)."
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-sm outline-none focus:border-blue-500 dark:focus:border-cyan-500 transition-all font-sans resize-none"
                    ></textarea>
                  </div>

                  {/* Submit logic */}
                  <button
                    id="form-submit-btn"
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 text-white font-bold rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 shadow-lg hover:shadow-cyan-400/10 hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all duration-200 cursor-pointer text-sm font-sans flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Receiving Request...
                      </span>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Get Service Support</span>
                      </>
                    )}
                  </button>

                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
