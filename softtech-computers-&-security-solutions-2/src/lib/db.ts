/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Theme } from '../types';

export interface SiteSettings {
  logoText: string;
  logoSubtext: string;
  logoUrl: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  email: string;
  addressShort: string;
  addressFull: string;
  googleMapEmbedUrl: string;
  googleMapLink: string;
  
  // Hero settings
  heroHeading: string;
  heroSubheading: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroBackgroundImage: string;
  
  // Services text
  servicesHeading: string;
  servicesSubheading: string;
  
  // CCTV text
  cctvHeading: string;
  cctvSubheading: string;
  cctvDescription: string;
  cctvFeaturesList: string[];
  
  // AMC text
  amcHeading: string;
  amcSubheading: string;
  amcDescription: string;
  amcFeaturesList: Array<{ title: string; description: string }>;

  // Data Recovery text
  recoveryHeading: string;
  recoverySubheading: string;
  recoveryDescription: string;
  recoveryWarningText: string;
  
  // About text
  aboutHeading: string;
  aboutSubheading: string;
  aboutParagraphs: string[];
  aboutStats: Array<{ value: string; label: string; iconName: string }>;

  // Footer text
  footerDescription: string;
  footerTimingsMonSat: string;
  footerTimingsSun: string;
  footerCorporateNotes: string;
  footerCopyrightText: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string; // Markdown/HTML content
  category: string;
  tags: string[];
  featuredImage: string;
  status: 'published' | 'draft';
  seoTitle: string;
  seoDescription: string;
  createdDate: string;
}

export interface CustomPage {
  id: string;
  title: string;
  slug: string;
  bannerImage: string;
  content: string; // HTML or Markdown
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  createdDate: string;
}

export interface EnquirySubmission {
  id: string;
  name: string;
  phone: string;
  service: string;
  message: string;
  status: 'read' | 'unread';
  submittedAt: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  size: string;
  createdDate: string;
}

export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  focusKeywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robotsTxt: string;
  sitemapXml: string;
}

export interface ThemeConfig {
  primaryColor: string; // Tailwind color class or hex, e.g. 'indigo' or 'cyan'
  secondaryColor: string; // e.g. 'pink' or 'emerald'
  enableThemeToggle: boolean;
  faviconUrl: string;
}

// Preseeded list of gorgeous technical repair image items for Cooch Behar local service representation
const DEFAULT_MEDIA: MediaItem[] = [
  {
    id: 'm1',
    name: 'hero_lab_bgl.jpg',
    url: 'https://images.unsplash.com/photo-1597872200919-21652f619550?auto=format&fit=crop&q=80&w=1200',
    size: '142 KB',
    createdDate: '2026-06-12'
  },
  {
    id: 'm2',
    name: 'cleanroom_repair_rack.jpg',
    url: 'https://images.unsplash.com/photo-1601524909162-be87252be298?auto=format&fit=crop&q=80&w=800',
    size: '89 KB',
    createdDate: '2026-06-13'
  },
  {
    id: 'm3',
    name: 'cctv_outdoor_bullet.jpg',
    url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800',
    size: '112 KB',
    createdDate: '2026-06-14'
  },
  {
    id: 'm4',
    name: 'data_recovery_platter.jpg',
    url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800',
    size: '95 KB',
    createdDate: '2026-06-15'
  }
];

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  logoText: 'Softtech Computers',
  logoSubtext: '& Security Solutions',
  logoUrl: '',
  phonePrimary: '+91 7319088749',
  phoneSecondary: '+91 7319088749',
  whatsappNumber: '+91 7319088749',
  email: 'rjrj4226@gmail.com',
  addressShort: 'Keshab Road, Cooch Behar',
  addressFull: 'Duttson Medical Complex, 2nd Floor, Keshab Road, near NBSTC Bus Terminus, Cooch Behar, West Bengal - 736101',
  googleMapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14342.333246237583!2d89.4418659!3d26.323789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e2fda8dbe7e725%3A0xb35a9fba7ff89fc8!2sCooch%20Behar%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  googleMapLink: 'https://maps.google.com/?q=Duttson+Medical+Complex,+Keshab+Road,+Cooch+Behar',
  
  heroHeading: 'Premium Laptop Repair & Professional Security Setups in Cooch Behar',
  heroSubheading: 'Certified technical lab for high-end computer servicing, CCTV camera installation, B2B AMC configurations, and safe cleanroom file recovery.',
  heroCtaPrimary: 'Get Instant Support',
  heroCtaSecondary: 'Chat on WhatsApp',
  heroBackgroundImage: 'https://images.unsplash.com/photo-1597872200919-21652f619550?auto=format&fit=crop&q=80&w=1200',
  
  servicesHeading: 'Professional Computer & Surveillance Services',
  servicesSubheading: 'From hardware repairs of laptops & desktops directly to advanced network configurations & multi-site IP camera integration.',
  
  cctvHeading: 'Advanced CCTV Installation & Security Audits',
  cctvSubheading: 'PROTECT YOUR ASSETS 24/7',
  cctvDescription: 'We provide top-tier commercial and residential dome & bullet surveillance, custom IP networks, cloud backing systems, and biometric lock configurations.',
  cctvFeaturesList: [
    'Ultra HD Night Vision & AI human tracking cameras',
    'Real-time mobile streaming with live alerts',
    'Professional network cabling with bulletproof casing',
    'Certified after-sales configuration and annual health audits'
  ],
  
  amcHeading: 'Comprehensive B2B Computer AMC Services',
  amcSubheading: 'PREVENT DOWNTIME. SECURE PROGRESS.',
  amcDescription: 'Tailored Annual Maintenance Contracts (AMC) designed for local enterprises, hospitals, banks, warehouses, and academic campuses across West Bengal.',
  amcFeaturesList: [
    { title: 'On-Demand Diagnostics', description: 'Immediate emergency visits when key systems halt.' },
    { title: 'Regular Optimization', description: 'Preventative logic, cleanups, dust vacuuming, thermal paste upgrades.' },
    { title: 'Backup Scheduling', description: 'Automated periodic business backup configuration schemes.' },
    { title: 'Software Audits', description: 'Genuine OS licensing, firewalls, and multi-user security setups.' }
  ],
  
  recoveryHeading: 'Cleanroom Data Rescue & Diagnostics',
  recoverySubheading: 'LOST FILE RECOVERY SPECIALISTS',
  recoveryDescription: 'Softtech Computers is West Bengal’s certified lab for physical and logical file recovery from corrupted HDDs, SSDs, formatted server nodes, and dropped flash USBs.',
  recoveryWarningText: '⚠️ CRITICAL WARNING: If your hard drive or device is making clicking noises, do not turn it on! Powering it on can scratch the magnetic disk plates, destroying data permanently. Bring it to our team immediately.',
  
  aboutHeading: 'Your Reliable IT & Surveillance Partner',
  aboutSubheading: 'GET TO KNOW US',
  aboutParagraphs: [
    'Softtech Computers & Security Solutions is Cooch Behar’s ultimate IT and surveillance system provider. We are dedicated to providing fast and reliable repair, installation, and preventative maintenance support for homes, retail stores, corporate offices, government facilities, and warehousing centers.',
    'Our expert in-house engineers are specialists in diagnosing complicated motherboard chip-level failures, upgrading computer networks, retrieving critical deleted records, repairing industrial printers, and creating complete cybersecurity infrastructures with premium CCTV systems.',
    'We prioritize user privacy and complete transparent service. From the initial diagnostic checkup to final component testing and handoff, you will receive real-time repair trackers and clear billing.'
  ],
  aboutStats: [
    { value: '8+', label: 'Years Of Service', iconName: 'Award' },
    { value: '1,500+', label: 'Devices Serviced', iconName: 'Users' },
    { value: '100%', label: 'Secure Data Privacy', iconName: 'ShieldCheck' },
    { value: '30 Min', label: 'Average Diagnosis', iconName: 'Clock' }
  ],

  footerDescription: 'Softtech Computers & Security Solutions is West Bengal\'s trusted technician lab for laptop motherboard servicing, corporate Annual Maintenance Contracts (AMC), server installations, cleanroom file recovery, and professional CCTV configurations.',
  footerTimingsMonSat: '10:00 AM - 08:30 PM',
  footerTimingsSun: 'Service Callouts Only',
  footerCorporateNotes: 'Providing verified onsite deployments in Cooch Behar, Alipurduar, and surrounding West Bengal regions.',
  footerCopyrightText: 'Softtech Computers & Security Solutions. All Rights Reserved.'
};

const DEFAULT_SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Laptop Repair',
    iconName: 'Laptop',
    description: 'Expert diagnostics, screen changes, keyboard alignments, motherboard chip-level troubleshooting, BGA graphic chip reballing, and performance tune-ups with genuine spare parts.',
    detailedDescription: 'Full motherboard circuitry tracing, liquid spill recovery, hinge and chassis reconstruction, original battery and display installations with direct manufacturer warranties.'
  },
  {
    id: 's2',
    title: 'Desktop Repair',
    iconName: 'Monitor',
    description: 'Complete PC hardware fault isolation, dynamic starting repairs, blue screen troubleshooting, virus cleanup, software installations, and customized office setups.',
    detailedDescription: 'Troubleshooting memory glitches, processor thermal repasting, power supply replacements, motherboard BIOS flashing, and operating system clean installs.'
  },
  {
    id: 's3',
    title: 'Computer Repair',
    iconName: 'Settings',
    description: 'Onsite and lab-based troubleshooting for servers, general computer rigs, billing machines, and localized systems, resolving any starting or lagging errors.',
    detailedDescription: 'System integration, firmware corrections, high-grade hardware replacement, peripheral cabling, system security hardening, and OS optimizations.'
  },
  {
    id: 's4',
    title: 'AMC Services',
    iconName: 'ShieldCheck',
    description: 'Proactive Annual Maintenance Contracts (AMC) for corporate workspaces, local resorts, medical pharmacies, offices, and schools, preventing hardware downtime.',
    detailedDescription: 'Includes regular physical checkups, backup scheduling, onsite breakdown assistance, rapid network audits, antivirus protections, and instant hardware support.'
  },
  {
    id: 's5',
    title: 'Data Recovery',
    iconName: 'Database',
    description: 'Advanced software-based and physical sector data harvesting from formatted, virus-affected, crashed, or completely dead hard drives, SSDs, and flash media.',
    detailedDescription: 'File signature scanning, logical partition restoration, raw system backups, and electronic board recoveries under secure client confidentiality agreements.'
  },
  {
    id: 's6',
    title: 'Printer Sales & Support',
    iconName: 'Printer',
    description: 'Reliable repair, servicing, pick-up roller adjustments, printhead cleaning, and cartridge ink refilling for leading printer brands like HP, Epson, and Canon.',
    detailedDescription: 'Laserjet and inkjet servicing, motherboard replacement, scanner unit repairs, multi-function network printer installations, and prompt onsite debugging.'
  },
  {
    id: 's7',
    title: 'CCTV Installation',
    iconName: 'Video',
    description: 'High-definition analog and IP camera alignments, secure NVR/DVR configurations, and dynamic mobile companion apps linking your stream live anywhere.',
    detailedDescription: 'Camera angle optimization, structured coaxial and Cat6 laying, night vision tuning, motion sensors, multi-TB storage configurations, and 100% secure offline layouts.'
  },
  {
    id: 's8',
    title: 'Peripherals & Accessories',
    iconName: 'Keyboard',
    description: 'Retail and supply of computer parts, high-performance keyboards, gaming setups, dynamic routers, and licensed software packages directly in Cooch Behar.',
    detailedDescription: 'OEM motherboard replacement parts, original chargers, solid state drives (SSD), RAM chips, external backup devices, and anti-virus licenses.'
  },
  {
    id: 's9',
    title: 'Home Tech Support',
    iconName: 'Home',
    description: 'Onsite tech technician assistance covering Wi-Fi setups, home network troubleshooting, computer checkups, and software repairs at your doorstep.',
    detailedDescription: 'Home network coverage mapping, Wi-Fi extender setups, smart TV connections, smart device configurations, and personal computer tuneups.'
  },
  {
    id: 's10',
    title: 'Business IT Support',
    iconName: 'Building',
    description: 'Full-infrastructure network wiring (LAN), active directory servers, remote secure support links, firewall rules, and structural multi-machine audits.',
    detailedDescription: 'Server architecture layout, multi-switch networking, printer directories sharing, network security optimization, and continuous uptime monitoring.'
  },
  {
    id: 's11',
    title: 'OTA Management',
    iconName: 'Hotel',
    description: 'Listing optimization on Booking.com, MMT, Goibibo, Agoda and Airbnb, driving higher occupancy levels and dynamic rates for local resorts and homestays.',
    detailedDescription: 'Visual optimization, descriptions upgrade, listing tags alignment, review management, room reservation syncs, and digital ranking improvements.'
  },
  {
    id: 's12',
    title: 'Revenue Management',
    iconName: 'TrendingUp',
    description: 'Algorithmic room rate pricing, seasonal tariffs, weekday/weekend demand optimization, and expert competitor tracking tools to double ARR and RevPAR margins.',
    detailedDescription: 'Strategic pricing audits, competitor tariff analysis, high-occupancy price multiplier settings, and recurring direct booking conversion strategies.'
  },
  {
    id: 's13',
    title: 'Digital Marketing Services',
    iconName: 'Globe',
    description: 'High Converting Meta ads, Google ads, Local Map optimizations (Google Business Profile), SEO, and localized lead generation campaigns.',
    detailedDescription: 'Brand page design, localized keywords mapping, local citation listings, digital ad copy production, customer acquisition hooks, and detailed analytical reviews.'
  }
];

const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 'b1',
    title: '5 Warning Signs Your Laptop Motherboard has a Short Circuit',
    slug: 'laptop-motherboard-short-circuit-signs',
    content: `<h3>Recognizing Chip-Level Failures Early</h3>
<p>Is your laptop behaving strangely? In Cooch Behar, we see hundreds of laptop boards suffering from voltage issues and physical moisture corrosion. Moisture is a primary factor during the heavy monsoon season of North Bengal.</p>
<h4>Here are the top warning signs:</h4>
<ul>
  <li><strong>Complete Power Deadlock:</strong> Pressing the power key does absolutely nothing, and no charging indicator light glows. This indicates a primary charger input MOSFET short circuit.</li>
  <li><strong>Instant Power Cycling:</strong> The LED lights up for a brief second, fan spins in a twitch, and immediately shuts down.</li>
  <li><strong>Burning Plastic Odor:</strong> This indicates an active hardware chip meltdown. Shut down the machine immediately and extract the battery!</li>
</ul>
<p>If you face any of these signs, do NOT repeatedly press the power button as it will increase voltage degradation onto critical parts like the CPU. Bring it to our Duttson Complex technical lab for precise oscilloscope testing.</p>`,
    category: 'Hardware Repair',
    tags: ['Motherboard', 'Laptop Maintenance', 'Tech Lab'],
    featuredImage: 'https://images.unsplash.com/photo-1597872200919-21652f619550?auto=format&fit=crop&q=80&w=800',
    status: 'published',
    seoTitle: 'Laptop Motherboard Repair Guide Cooch Behar | STCSS Blog',
    seoDescription: 'Discover the warning signs of a motherboard voltage short circuit. Learn what steps to take before bringing it for chip level servicing.',
    createdDate: '2026-06-10'
  },
  {
    id: 'b2',
    title: 'IP Camera vs Analog CCTV: Which is Best for Local Cooch Behar Businesses?',
    slug: 'ip-camera-vs-analog-cctv-businesses',
    content: `<h3>Selecting the Ideal Surveillance Architecture</h3>
<p>As retail spaces and warehouses expand rapidly inside Alipurduar & Cooch Behar, choosing the right surveillance setup can be critical. Let\'s evaluate the hardware technologies.</p>
<h4>1. Analog HD CCTV Cameras (Excellent Savings)</h4>
<p>Analog systems convert video to Coaxial cable formats sending it into Digital Video Recorders (DVRs). They are highly reliable, offer great color accuracy, and feature much lower hardware cost.</p>
<h4>2. IP Network Camera Systems (Elite Resolution & Intelligence)</h4>
<p>IP systems encrypt and digitize video on the camera itself, sending data over dynamic LAN cables (Cat6) via PoE switches. They offer remote digital zooming without image loss, smart human motion-trigger lines, and central cloud backing capabilities.</p>
<p>For small retail stores, standard analog HD systems work wonderfully. For jewelry showrooms, commercial banks, or multi-level schools, IP systems provide the absolute detail required for full security protection.</p>`,
    category: 'Surveillance',
    tags: ['CCTV', 'IP Cameras', 'Security setups'],
    featuredImage: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800',
    status: 'published',
    seoTitle: 'IP Camera vs CCTV in Cooch Behar: Ultimate Business Guide 2026',
    seoDescription: 'Unsure between Analog or IP security setups? Read our comprehensive comparison on resolution, cables, cost, and remote mobile viewing options.',
    createdDate: '2026-06-14'
  }
];

const DEFAULT_PAGES: CustomPage[] = [
  {
    id: 'p1',
    title: 'CCTV Warranty & After-Sales Support Terms',
    slug: 'cctv-warranty-support',
    bannerImage: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=1200',
    content: `<h2>Official Support & CCTV Terms</h2>
<p>At Softtech Computers & Security Solutions, we ensure every corporate camera deployment is protected. Here are our transparent warranty protocols.</p>
<h3>1. Hardware Warranty Structure</h3>
<p>All supplied cameras (Hikvision, CP PLUS, Dahua) carry official brand manufacturer warranties starting from 1 to 2 years based on product tiers. Hard Drives for security recorders carry standard replacement packaging support.</p>
<h3>2. Workmanship Guarantee</h3>
<p>Our lab provides 30 days of complimentary wire checks and signal tuning. Any physical wire cutouts by mouse bits, thunderstorms, or external weather damage can be addressed through paid visits or local AMC plans.</p>`,
    seoTitle: 'Official CCTV Warranty terms - Cooch Behar Security Support',
    seoDescription: 'Review our warranty guidelines, signal tuning periods, and OEM manufacturing coverage details for Softtech security clients.',
    seoKeywords: 'CCTV warranty Cooch Behar, Hikvision provider West Bengal, CP Plus support',
    createdDate: '2026-06-14'
  }
];

const DEFAULT_ENQUIRIES: EnquirySubmission[] = [
  {
    id: 'e1',
    name: 'Prasun Sen (Cooch Behar Medical Hall)',
    phone: '+91 94340 12345',
    service: 'Enterprise AMC Contracts',
    message: 'Hello, we require an AMC quotation for our pharmacy computer system and medical billing printers. We have 5 computers in our main branch. Please arrange an inspection.',
    status: 'unread',
    submittedAt: '2026-06-14T11:45:00Z'
  },
  {
    id: 'e2',
    name: 'Ananya Roy',
    phone: '+91 70013 98765',
    service: 'Chip-Level Laptop Repair',
    message: 'My HP laptop suffered a liquid spill yesterday. It turns on but shows a black screen with fan sounds. Are you open on Monday morning for checks?',
    status: 'read',
    submittedAt: '2026-06-13T16:21:00Z'
  }
];

const DEFAULT_SEO_SETTINGS: SEOSettings = {
  metaTitle: 'Softtech Computers & Security Solutions | Laptop Repair & CCTV, Cooch Behar',
  metaDescription: 'Softtech Computers & Security Solutions offers laptop repair, desktop servicing, AMC, cleanroom file recovery, printer support and CCTV installation in Cooch Behar. Call now for professional tech support.',
  focusKeywords: 'computer repair Cooch Behar, laptop repair Cooch Behar, CCTV Cooch Behar, AMC services Cooch Behar',
  ogTitle: 'Softtech Computers & Security Solutions Cooch Behar',
  ogDescription: 'Trusted technical support agency for motherboards, custom desktops, and professional dome/bullet CCTV camera surveillance setups in North Bengal.',
  ogImage: 'https://images.unsplash.com/photo-1597872200919-21652f619550?auto=format&fit=crop&q=80&w=1200',
  robotsTxt: `User-agent: *\nDisallow: /admin\nAllow: /\n\nSitemap: https://softtechcomputers.com/sitemap.xml`,
  sitemapXml: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://softtechcomputers.com/</loc>\n    <lastmod>2026-06-15</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n  <url>\n    <loc>https://softtechcomputers.com/#services</loc>\n    <lastmod>2026-06-15</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://softtechcomputers.com/#cctv</loc>\n    <lastmod>2026-06-15</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>`
};

const DEFAULT_THEME_CONFIG: ThemeConfig = {
  primaryColor: 'cyan',
  secondaryColor: 'pink',
  enableThemeToggle: true,
  faviconUrl: ''
};

// Database utility triggers using localStorage
export const db = {
  // Authentication check
  login(username: string, password: string): boolean {
    if (username.trim() === 'admin' && password.trim() === 'admin123') {
      try {
        localStorage.setItem('stcss_admin_auth', 'true');
        return true;
      } catch (e) {
        return true;
      }
    }
    return false;
  },
  
  logout(): void {
    try {
      localStorage.removeItem('stcss_admin_auth');
    } catch (_) {}
  },
  
  isLoggedIn(): boolean {
    try {
      return localStorage.getItem('stcss_admin_auth') === 'true';
    } catch (_) {
      return false;
    }
  },

  // Site settings
  getSiteSettings(): SiteSettings {
    try {
      const val = localStorage.getItem('stcss_site_settings');
      if (val) {
        const parsed = JSON.parse(val);
        parsed.phonePrimary = '+91 7319088749';
        parsed.phoneSecondary = '+91 7319088749';
        parsed.whatsappNumber = '+91 7319088749';
        return parsed;
      }
    } catch (_) {}
    return DEFAULT_SITE_SETTINGS;
  },
  
  saveSiteSettings(settings: SiteSettings): void {
    try {
      localStorage.setItem('stcss_site_settings', JSON.stringify(settings));
      window.dispatchEvent(new Event('stcss_db_update'));
    } catch (_) {}
  },
  
  // Services
  getServices(): Service[] {
    try {
      const val = localStorage.getItem('stcss_services');
      if (val) {
        const parsed = JSON.parse(val);
        if (Array.isArray(parsed) && parsed.length >= 13) {
          return parsed;
        }
      }
    } catch (_) {}
    return DEFAULT_SERVICES;
  },
  
  saveServices(services: Service[]): void {
    try {
      localStorage.setItem('stcss_services', JSON.stringify(services));
      window.dispatchEvent(new Event('stcss_db_update'));
    } catch (_) {}
  },
  
  addService(service: Omit<Service, 'id'>): void {
    const list = this.getServices();
    const newItem: Service = {
      ...service,
      id: 's-' + Math.random().toString(36).substring(2, 9)
    };
    list.push(newItem);
    this.saveServices(list);
  },
  
  updateService(service: Service): void {
    const list = this.getServices();
    const idx = list.findIndex(s => s.id === service.id);
    if (idx !== -1) {
      list[idx] = service;
      this.saveServices(list);
    }
  },
  
  deleteService(id: string): void {
    const list = this.getServices().filter(s => s.id !== id);
    this.saveServices(list);
  },

  // Blogs
  getBlogs(): BlogPost[] {
    try {
      const val = localStorage.getItem('stcss_blogs');
      if (val) return JSON.parse(val);
    } catch (_) {}
    return DEFAULT_BLOGS;
  },
  
  saveBlogs(blogs: BlogPost[]): void {
    try {
      localStorage.setItem('stcss_blogs', JSON.stringify(blogs));
      window.dispatchEvent(new Event('stcss_db_update'));
    } catch (_) {}
  },
  
  addBlog(blog: Omit<BlogPost, 'id' | 'createdDate'>): void {
    const list = this.getBlogs();
    const newItem: BlogPost = {
      ...blog,
      id: 'b-' + Math.random().toString(36).substring(2, 9),
      createdDate: new Date().toISOString().split('T')[0]
    };
    list.push(newItem);
    this.saveBlogs(list);
  },
  
  updateBlog(blog: BlogPost): void {
    const list = this.getBlogs();
    const idx = list.findIndex(b => b.id === blog.id);
    if (idx !== -1) {
      list[idx] = blog;
      this.saveBlogs(list);
    }
  },
  
  deleteBlog(id: string): void {
    const list = this.getBlogs().filter(b => b.id !== id);
    this.saveBlogs(list);
  },

  // Custom pages
  getPages(): CustomPage[] {
    try {
      const val = localStorage.getItem('stcss_pages');
      if (val) return JSON.parse(val);
    } catch (_) {}
    return DEFAULT_PAGES;
  },
  
  savePages(pages: CustomPage[]): void {
    try {
      localStorage.setItem('stcss_pages', JSON.stringify(pages));
      window.dispatchEvent(new Event('stcss_db_update'));
    } catch (_) {}
  },
  
  addPage(page: Omit<CustomPage, 'id' | 'createdDate'>): void {
    const list = this.getPages();
    const newItem: CustomPage = {
      ...page,
      id: 'p-' + Math.random().toString(36).substring(2, 9),
      createdDate: new Date().toISOString().split('T')[0]
    };
    list.push(newItem);
    this.savePages(list);
  },
  
  updatePage(page: CustomPage): void {
    const list = this.getPages();
    const idx = list.findIndex(p => p.id === page.id);
    if (idx !== -1) {
      list[idx] = page;
      this.savePages(list);
    }
  },
  
  deletePage(id: string): void {
    const list = this.getPages().filter(p => p.id !== id);
    this.savePages(list);
  },

  // Enquiries
  getEnquiries(): EnquirySubmission[] {
    try {
      const val = localStorage.getItem('stcss_enquiries');
      if (val) return JSON.parse(val);
    } catch (_) {}
    return DEFAULT_ENQUIRIES;
  },
  
  saveEnquiries(enquiries: EnquirySubmission[]): void {
    try {
      localStorage.setItem('stcss_enquiries', JSON.stringify(enquiries));
      window.dispatchEvent(new Event('stcss_db_update'));
    } catch (_) {}
  },
  
  addEnquiry(enquiry: Omit<EnquirySubmission, 'id' | 'status' | 'submittedAt'>): void {
    const list = this.getEnquiries();
    const newItem: EnquirySubmission = {
      ...enquiry,
      id: 'e-' + Math.random().toString(36).substring(2, 9),
      status: 'unread',
      submittedAt: new Date().toISOString()
    };
    list.unshift(newItem); // put it first
    this.saveEnquiries(list);
  },
  
  markEnquiry(id: string, status: 'read' | 'unread'): void {
    const list = this.getEnquiries();
    const idx = list.findIndex(e => e.id === id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], status };
      this.saveEnquiries(list);
    }
  },
  
  deleteEnquiry(id: string): void {
    const list = this.getEnquiries().filter(e => e.id !== id);
    this.saveEnquiries(list);
  },

  // Media Gallery
  getMedia(): MediaItem[] {
    try {
      const val = localStorage.getItem('stcss_media');
      if (val) return JSON.parse(val);
    } catch (_) {}
    return DEFAULT_MEDIA;
  },
  
  saveMedia(media: MediaItem[]): void {
    try {
      localStorage.setItem('stcss_media', JSON.stringify(media));
      window.dispatchEvent(new Event('stcss_db_update'));
    } catch (_) {}
  },
  
  addMediaItem(name: string, url: string): void {
    const list = this.getMedia();
    const sizeKb = Math.floor(Math.random() * 150) + 40;
    const newItem: MediaItem = {
      id: 'm-' + Math.random().toString(36).substring(2, 9),
      name,
      url,
      size: `${sizeKb} KB`,
      createdDate: new Date().toISOString().split('T')[0]
    };
    list.push(newItem);
    this.saveMedia(list);
  },
  
  deleteMediaItem(id: string): void {
    const list = this.getMedia().filter(m => m.id !== id);
    this.saveMedia(list);
  },

  // SEO Settings
  getSEOSettings(): SEOSettings {
    try {
      const val = localStorage.getItem('stcss_seo_settings');
      if (val) return JSON.parse(val);
    } catch (_) {}
    return DEFAULT_SEO_SETTINGS;
  },
  
  saveSEOSettings(settings: SEOSettings): void {
    try {
      localStorage.setItem('stcss_seo_settings', JSON.stringify(settings));
      window.dispatchEvent(new Event('stcss_db_update'));
    } catch (_) {}
  },

  // Theme Config
  getThemeConfig(): ThemeConfig {
    try {
      const val = localStorage.getItem('stcss_theme_cfg');
      if (val) return JSON.parse(val);
    } catch (_) {}
    return DEFAULT_THEME_CONFIG;
  },
  
  saveThemeConfig(config: ThemeConfig): void {
    try {
      localStorage.setItem('stcss_theme_cfg', JSON.stringify(config));
      window.dispatchEvent(new Event('stcss_db_update'));
    } catch (_) {}
  }
};
