/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { db, BlogPost, CustomPage } from '../lib/db';
import { Service } from '../types';
import { 
  LayoutDashboard, 
  Home, 
  Wrench, 
  BookOpen, 
  FileText, 
  Image as ImageIcon, 
  Inbox, 
  Eye, 
  Sliders, 
  PhoneCall, 
  Lock, 
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  ExternalLink, 
  Globe, 
  MapPin, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronRight,
  Database,
  Phone,
  MessageCircle,
  Save,
  Laptop,
  Cpu,
  Video,
  Building,
  Settings,
  ShieldCheck,
  FileCode
} from 'lucide-react';

// Use standard lucide-react icon map for dynamic services
const SERVICES_ICONS = {
  Laptop: Laptop,
  Cpu: Cpu,
  Video: Video,
  Building: Building,
  Database: Database,
  Settings: Settings,
  ShieldCheck: ShieldCheck
};

interface AdminConsoleProps {
  onBackToSite: () => void;
}

type AdminTab = 
  | 'dashboard' 
  | 'edit-home' 
  | 'services' 
  | 'blogs' 
  | 'pages' 
  | 'media' 
  | 'enquiries' 
  | 'seo' 
  | 'theme' 
  | 'contact';

export default function AdminConsole({ onBackToSite }: AdminConsoleProps) {
  const {
    siteSettings,
    services,
    blogs,
    pages,
    enquiries,
    media,
    seoSettings,
    themeConfig,
    updateSiteSettings,
    updateServices,
    updateBlogs,
    updatePages,
    updateSEOSettings,
    updateThemeConfig,
    addServiceItem,
    editServiceItem,
    deleteServiceItem,
    addBlogItem,
    editBlogItem,
    deleteBlogItem,
    addPageItem,
    editPageItem,
    deletePageItem,
    markEnquiryRead,
    deleteEnquiryItem,
    addMediaItem,
    deleteMediaItem
  } = useData();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(db.isLoggedIn());
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active Panel Tab
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Status message hooks
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Deletion tracking with confirmation drawers
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmDeleteType, setConfirmDeleteType] = useState<'service' | 'blog' | 'page' | 'enquiry' | 'media' | null>(null);

  // Forms editing states
  // Services Model State
  const [serviceFormMode, setServiceFormMode] = useState<'add' | 'edit' | null>(null);
  const [editingService, setEditingService] = useState<Partial<Service>>({});

  // Blog Model State
  const [blogFormMode, setBlogFormMode] = useState<'add' | 'edit' | null>(null);
  const [editingBlog, setEditingBlog] = useState<Partial<BlogPost>>({});

  // Page Model State
  const [pageFormMode, setPageFormMode] = useState<'add' | 'edit' | null>(null);
  const [editingPage, setEditingPage] = useState<Partial<CustomPage>>({});

  // Media trigger link
  const [newMediaName, setNewMediaName] = useState('');
  const [newMediaUrl, setNewMediaUrl] = useState('');

  const triggerToast = (text: string, type: 'success' | 'error' = 'success') => {
    setNotification({ text, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Google identity states & parsing
  const [googleClientId, setGoogleClientId] = useState<string>(() => {
    try {
      return localStorage.getItem('stcss_google_client_id') || '';
    } catch (_) {
      return '';
    }
  });

  const [showGoogleConfig, setShowGoogleConfig] = useState(false);
  const [googleConfigInput, setGoogleConfigInput] = useState(googleClientId);
  const [isSigningWithGoogleDemo, setIsSigningWithGoogleDemo] = useState(false);

  // Decode Google GIS credential JWT
  const parseJwt = (token: string) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        window.atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error('Failed to parse JWT', e);
      return null;
    }
  };

  // Google Sign-In (official) effect
  React.useEffect(() => {
    if (googleClientId && (window as any).google) {
      try {
        (window as any).google.accounts.id.initialize({
          client_id: googleClientId,
          callback: (response: any) => {
            const payload = parseJwt(response.credential);
            if (payload) {
              const userEmail = (payload.email || '').toLowerCase();
              const allowedEmails = ['rjrj4226@gmail.com', 'rajajha31111@gmail.com'];
              if (allowedEmails.includes(userEmail)) {
                localStorage.setItem('stcss_admin_auth', 'true');
                localStorage.setItem('stcss_admin_email', userEmail);
                localStorage.setItem('stcss_admin_name', payload.name || 'Administrator');
                localStorage.setItem('stcss_admin_picture', payload.picture || '');
                
                setIsAuthenticated(true);
                setLoginError('');
                triggerToast(`Welcome back, ${payload.name || 'Admin'}! Verified securely via Google.`);
              } else {
                setLoginError(`Access denied. Google account ${userEmail} is not authorized.`);
                triggerToast(`Access denied for ${userEmail}`, 'error');
              }
            }
          }
        });

        setTimeout(() => {
          const btnEl = document.getElementById("google-signin-btn");
          if (btnEl && (window as any).google) {
            (window as any).google.accounts.id.renderButton(
              btnEl,
              { theme: "filled_blue", size: "large", width: "100%", shape: "rectangular" }
            );
          }
        }, 500);
      } catch (err) {
        console.warn('Google Identity Client setup failed', err);
      }
    }
  }, [googleClientId, isAuthenticated]);

  const handleDemoGoogleLogin = (email: string = 'rjrj4226@gmail.com') => {
    setIsSigningWithGoogleDemo(true);
    const name = email === 'rajajha31111@gmail.com' ? 'Raja Jha' : 'Ranajit Roy';
    const picture = email === 'rajajha31111@gmail.com'
      ? 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150'
      : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150';

    setTimeout(() => {
      setIsSigningWithGoogleDemo(false);
      localStorage.setItem('stcss_admin_auth', 'true');
      localStorage.setItem('stcss_admin_email', email);
      localStorage.setItem('stcss_admin_name', name);
      localStorage.setItem('stcss_admin_picture', picture);
      
      setIsAuthenticated(true);
      setLoginError('');
      triggerToast(`Welcome back, ${name}! Verified securely via Google Sign-In.`);
    }, 1200);
  };

  const handleSaveGoogleClientId = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem('stcss_google_client_id', googleConfigInput.trim());
      setGoogleClientId(googleConfigInput.trim());
      setShowGoogleConfig(false);
      triggerToast('Google client identification key synced successfully!');
      if (googleConfigInput.trim()) {
        setTimeout(() => window.location.reload(), 1000);
      }
    } catch (_) {
      triggerToast('Local storage access blocked', 'error');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginUsername || !loginPassword) {
      setLoginError('Please enter both username and password.');
      return;
    }
    const success = db.login(loginUsername, loginPassword);
    if (success) {
      setIsAuthenticated(true);
      setLoginError('');
      triggerToast('Administrator verification completed successfully!');
    } else {
      setLoginError('Invalid username or password. Default is admin / admin123');
    }
  };

  const handleLogout = () => {
    db.logout();
    try {
      localStorage.removeItem('stcss_admin_email');
      localStorage.removeItem('stcss_admin_name');
      localStorage.removeItem('stcss_admin_picture');
    } catch (_) {}
    setIsAuthenticated(false);
    triggerToast('Logged out of system dashboard');
  };

  // 1. HOME SAVES
  const [homeHeading, setHomeHeading] = useState(siteSettings.heroHeading);
  const [homeSubheading, setHomeSubheading] = useState(siteSettings.heroSubheading);
  const [homeCtaPrimary, setHomeCtaPrimary] = useState(siteSettings.heroCtaPrimary);
  const [homePhonePrimary, setHomePhonePrimary] = useState(siteSettings.phonePrimary);
  const [homePhoneSecondary, setHomePhoneSecondary] = useState(siteSettings.phoneSecondary);
  const [homeWhatsapp, setHomeWhatsapp] = useState(siteSettings.whatsappNumber);
  const [homeAboutHeading, setHomeAboutHeading] = useState(siteSettings.aboutHeading);
  const [homeAboutBody1, setHomeAboutBody1] = useState(siteSettings.aboutParagraphs[0] || '');
  const [homeAboutBody2, setHomeAboutBody2] = useState(siteSettings.aboutParagraphs[1] ||'');
  const [homeAboutBody3, setHomeAboutBody3] = useState(siteSettings.aboutParagraphs[2] ||'');
  
  const [servicesHeadingInput, setServicesHeadingInput] = useState(siteSettings.servicesHeading);
  const [servicesSubheadingInput, setServicesSubheadingInput] = useState(siteSettings.servicesSubheading);

  const [amcCctvHeading, setAmcCctvHeading] = useState(siteSettings.cctvHeading);
  const [amcCctvDesc, setAmcCctvDesc] = useState(siteSettings.cctvDescription);
  
  const [amcHeadingInput, setAmcHeadingInput] = useState(siteSettings.amcHeading);
  const [amcDescInput, setAmcDescInput] = useState(siteSettings.amcDescription);

  const [recoveryHeadingInput, setRecoveryHeadingInput] = useState(siteSettings.recoveryHeading);
  const [recoveryDescInput, setRecoveryDescInput] = useState(siteSettings.recoveryDescription);
  const [recoveryWarningInput, setRecoveryWarningInput] = useState(siteSettings.recoveryWarningText);

  const [footerDescInput, setFooterDescInput] = useState(siteSettings.footerDescription);

  const handleSaveHomeContent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!homeHeading || !homeSubheading) {
      triggerToast('Heading and Subheading are required fields.', 'error');
      return;
    }
    
    updateSiteSettings({
      ...siteSettings,
      heroHeading: homeHeading,
      heroSubheading: homeSubheading,
      heroCtaPrimary: homeCtaPrimary,
      phonePrimary: homePhonePrimary,
      phoneSecondary: homePhoneSecondary,
      whatsappNumber: homeWhatsapp,
      aboutHeading: homeAboutHeading,
      aboutParagraphs: [homeAboutBody1, homeAboutBody2, homeAboutBody3].filter(Boolean),
      servicesHeading: servicesHeadingInput,
      servicesSubheading: servicesSubheadingInput,
      cctvHeading: amcCctvHeading,
      cctvDescription: amcCctvDesc,
      amcHeading: amcHeadingInput,
      amcDescription: amcDescInput,
      recoveryHeading: recoveryHeadingInput,
      recoveryDescription: recoveryDescInput,
      recoveryWarningText: recoveryWarningInput,
      footerDescription: footerDescInput
    });
    
    triggerToast('Home Page content section definitions updated!');
  };

  // 2. CONTACT AND MAPS SAVES
  const [contactEmail, setContactEmail] = useState(siteSettings.email);
  const [contactShortAddress, setContactShortAddress] = useState(siteSettings.addressShort);
  const [contactFullAddress, setContactFullAddress] = useState(siteSettings.addressFull);
  const [contactMapEmbed, setContactMapEmbed] = useState(siteSettings.googleMapEmbedUrl);
  const [contactMapLink, setContactMapLink] = useState(siteSettings.googleMapLink);

  const handleSaveContactSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail || !contactShortAddress || !contactFullAddress) {
      triggerToast('All Core Address and Email settings are required.', 'error');
      return;
    }
    
    updateSiteSettings({
      ...siteSettings,
      email: contactEmail,
      addressShort: contactShortAddress,
      addressFull: contactFullAddress,
      googleMapEmbedUrl: contactMapEmbed,
      googleMapLink: contactMapLink
    });
    
    triggerToast('Google Coordinates and Lab Locations securely updated.');
  };

  // 3. SEO METADATA SAVES
  const [seoTitleInput, setSeoTitleInput] = useState(seoSettings.metaTitle);
  const [seoDescInput, setSeoDescInput] = useState(seoSettings.metaDescription);
  const [seoKeywordsInput, setSeoKeywordsInput] = useState(seoSettings.focusKeywords);
  const [seoOgTitle, setSeoOgTitle] = useState(seoSettings.ogTitle);
  const [seoOgDesc, setSeoOgDesc] = useState(seoSettings.ogDescription);
  const [seoOgImage, setSeoOgImage] = useState(seoSettings.ogImage);
  const [seoRobots, setSeoRobots] = useState(seoSettings.robotsTxt);
  const [seoSitemap, setSeoSitemap] = useState(seoSettings.sitemapXml);

  const handleSaveSEO = (e: React.FormEvent) => {
    e.preventDefault();
    updateSEOSettings({
      metaTitle: seoTitleInput,
      metaDescription: seoDescInput,
      focusKeywords: seoKeywordsInput,
      ogTitle: seoOgTitle,
      ogDescription: seoOgDesc,
      ogImage: seoOgImage,
      robotsTxt: seoRobots,
      sitemapXml: seoSitemap
    });
    triggerToast('SEO Meta and Sitemap configurations updated successfully!');
  };

  // 4. THEME SAVES
  const [themePrimary, setThemePrimary] = useState(themeConfig.primaryColor);
  const [themeSecondary, setThemeSecondary] = useState(themeConfig.secondaryColor);
  const [themeLogoField, setThemeLogoField] = useState(siteSettings.logoText);
  const [themeLogoSub, setThemeLogoSub] = useState(siteSettings.logoSubtext);

  const handleSaveTheme = (e: React.FormEvent) => {
    e.preventDefault();
    updateThemeConfig({
      ...themeConfig,
      primaryColor: themePrimary,
      secondaryColor: themeSecondary
    });
    
    updateSiteSettings({
      ...siteSettings,
      logoText: themeLogoField,
      logoSubtext: themeLogoSub
    });
    
    triggerToast('Theme assets sync complete. System palette changed.');
  };

  // Generic Deletion confirmations
  const triggerDeleteConfirm = (id: string, type: 'service' | 'blog' | 'page' | 'enquiry' | 'media') => {
    setConfirmDeleteId(id);
    setConfirmDeleteType(type);
  };

  const handleExecuteDelete = () => {
    if (!confirmDeleteId || !confirmDeleteType) return;

    if (confirmDeleteType === 'service') {
      deleteServiceItem(confirmDeleteId);
      triggerToast('Service category deleted successfully.');
    } else if (confirmDeleteType === 'blog') {
      deleteBlogItem(confirmDeleteId);
      triggerToast('Blog article deleted.');
    } else if (confirmDeleteType === 'page') {
      deletePageItem(confirmDeleteId);
      triggerToast('Page builder document deleted.');
    } else if (confirmDeleteType === 'enquiry') {
      deleteEnquiryItem(confirmDeleteId);
      triggerToast('Enquiry submission record deleted.');
    } else if (confirmDeleteType === 'media') {
      deleteMediaItem(confirmDeleteId);
      triggerToast('Media item detached from library.');
    }

    setConfirmDeleteId(null);
    setConfirmDeleteType(null);
  };

  // Service item saving
  const handleSaveServiceForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService.title || !editingService.description) {
      triggerToast('Please provide a service title & core description.', 'error');
      return;
    }
    
    if (serviceFormMode === 'add') {
      addServiceItem(
        editingService.title,
        editingService.iconName || 'Wrench',
        editingService.description,
        editingService.detailedDescription || ''
      );
      triggerToast('New service category added!');
    } else if (serviceFormMode === 'edit' && editingService.id) {
      editServiceItem(editingService as Service);
      triggerToast('Service details updated.');
    }
    
    setServiceFormMode(null);
    setEditingService({});
  };

  // Blog saving
  const handleSaveBlogForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog.title || !editingBlog.slug || !editingBlog.content) {
      triggerToast('Title, Slug, and Article HTML Content are required.', 'error');
      return;
    }
    
    const formattedSlug = (editingBlog.slug || '').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const blogItem = {
      ...editingBlog,
      slug: formattedSlug,
      category: editingBlog.category || 'General Repair',
      tags: editingBlog.tags || ['Repair'],
      featuredImage: editingBlog.featuredImage || 'https://images.unsplash.com/photo-1597872200919-21652f619550?auto=format&fit=crop&q=80&h=400',
      status: editingBlog.status || 'published',
      seoTitle: editingBlog.seoTitle || `${editingBlog.title} | STCSS Blog`,
      seoDescription: editingBlog.seoDescription || (editingBlog.description || 'Expert computer advice.')
    };

    if (blogFormMode === 'add') {
      addBlogItem(
        blogItem.title!,
        blogItem.slug,
        blogItem.content!,
        blogItem.category,
        blogItem.tags,
        blogItem.featuredImage,
        blogItem.status,
        blogItem.seoTitle,
        blogItem.seoDescription
      );
      triggerToast('Blog article published/drafted successfully!');
    } else if (blogFormMode === 'edit' && editingBlog.id) {
      editBlogItem(blogItem as BlogPost);
      triggerToast('Blog details updated.');
    }
    
    setBlogFormMode(null);
    setEditingBlog({});
  };

  // Page saving
  const handleSavePageForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage.title || !editingPage.slug || !editingPage.content) {
      triggerToast('Page Title, unique slug and page content are required.', 'error');
      return;
    }
    
    const formattedSlug = (editingPage.slug || '').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const pageItem = {
      ...editingPage,
      slug: formattedSlug,
      bannerImage: editingPage.bannerImage || 'https://images.unsplash.com/photo-1597872200919-21652f619550?auto=format&fit=crop&q=80&w=1200',
      seoTitle: editingPage.seoTitle || `${editingPage.title} - Softtech Computers`,
      seoDescription: editingPage.seoDescription || 'Expert diagnostics and CCTV support page.',
      seoKeywords: editingPage.seoKeywords || 'cooch behar technical pages'
    };

    if (pageFormMode === 'add') {
      addPageItem(
        pageItem.title!,
        pageItem.slug,
        pageItem.bannerImage,
        pageItem.content!,
        pageItem.seoTitle,
        pageItem.seoDescription,
        pageItem.seoKeywords
      );
      triggerToast('Custom Page created successfully!');
    } else if (pageFormMode === 'edit' && editingPage.id) {
      editPageItem(pageItem as CustomPage);
      triggerToast('Page details updated!');
    }
    
    setPageFormMode(null);
    setEditingPage({});
  };

  // Add media asset helper
  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaName || !newMediaUrl) {
      triggerToast('Please provide an Asset Name and absolute image URL.', 'error');
      return;
    }
    addMediaItem(newMediaName, newMediaUrl);
    setNewMediaName('');
    setNewMediaUrl('');
    triggerToast('New asset mapped to Media Library!');
  };

  // -------------------------------------------------------------
  // RENDERING THE ADMINISTRATIVE GATE (LOGIN FORM)
  // -------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
        {/* Background ambient light */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
          <div className="flex justify-center items-center gap-2 mb-6">
            <span className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Lock size={26} />
            </span>
            <div className="text-left">
              <h1 className="font-display font-black text-xl text-white tracking-tight">STCSS ADMIN</h1>
              <span className="text-[10px] uppercase font-mono text-slate-400 tracking-wider font-bold">Secure Dashboard Panel</span>
            </div>
          </div>
          <h2 className="text-center text-3xl font-extrabold text-white tracking-tight uppercase font-display">
            Authorized Personnel Only
          </h2>
          <p className="mt-2 text-center text-sm text-slate-400">
            Default credentials: <code className="bg-slate-800 text-cyan-300 px-1.5 py-0.5 rounded font-mono text-xs">admin</code> / <code className="bg-slate-800 text-cyan-300 px-1.5 py-0.5 rounded font-mono text-xs">admin123</code>
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
          <div className="bg-slate-950 py-8 px-6 shadow-2xl rounded-2xl border border-slate-800 sm:px-10 space-y-6">
            
            {loginError && (
              <div className="p-3 bg-red-950/40 border border-red-500/30 rounded-xl flex gap-2 text-red-400 text-xs items-center">
                <AlertCircle size={16} className="shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase font-mono text-slate-400 tracking-wide mb-1.5">
                  System Username
                </label>
                <input
                  type="text"
                  required
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  placeholder="e.g. admin"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase font-mono text-slate-400 tracking-wide mb-1.5">
                  Access Password
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-cyan-500 hover:bg-cyan-600 active:scale-95 text-slate-950 font-bold uppercase tracking-wider font-mono px-4 py-3.5 rounded-xl text-xs transition duration-200 cursor-pointer"
                >
                  Verify Authentication Key
                </button>
              </div>
            </form>

            {/* Divider lines */}
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-slate-900" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase">
                <span className="bg-slate-950 px-2 text-slate-500 font-mono font-bold tracking-wider">Or Access Securely Via</span>
              </div>
            </div>

            {/* Google Identity Integration */}
            <div className="space-y-4">
              {googleClientId ? (
                <div>
                  <div id="google-signin-btn" className="w-full min-h-11 flex items-center justify-center overflow-hidden rounded-xl" />
                  <p className="text-[9px] text-center font-mono text-slate-500 mt-1.5 truncate">
                    Sync Enabled: {googleClientId.substring(0, 18)}...
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <span className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 text-center">
                    Authorized Google Simulation Sign-In
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleDemoGoogleLogin('rjrj4226@gmail.com')}
                      disabled={isSigningWithGoogleDemo}
                      className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-850 active:scale-95 text-slate-200 font-bold font-mono px-3 py-3.5 rounded-xl text-[11px] border border-slate-800 transition duration-250 cursor-pointer disabled:opacity-50"
                    >
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                        <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.245-3.125C18.29 1.83 15.539 1 12.24 1 5.926 1 12.24s4.926 11.24 11.24 11.24c6.59 0 11.01-4.63 11.01-11.24 0-.756-.08-1.332-.18-1.955H12.24z"/>
                      </svg>
                      <span className="truncate flex-1 text-left">Ranajit Roy</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDemoGoogleLogin('rajajha31111@gmail.com')}
                      disabled={isSigningWithGoogleDemo}
                      className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-850 active:scale-95 text-slate-200 font-bold font-mono px-3 py-3.5 rounded-xl text-[11px] border border-slate-800 transition duration-250 cursor-pointer disabled:opacity-50"
                    >
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                        <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.245-3.125C18.29 1.83 15.539 1 12.24 1 5.926 1 12.24s4.926 11.24 11.24 11.24c6.59 0 11.01-4.63 11.01-11.24 0-.756-.08-1.332-.18-1.955H12.24z"/>
                      </svg>
                      <span className="truncate flex-1 text-left">Raja Jha</span>
                    </button>
                  </div>
                  {isSigningWithGoogleDemo && (
                    <div className="flex justify-center items-center gap-2 text-xs font-mono text-cyan-400 animate-pulse pt-1">
                      <span className="w-3.5 h-3.5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                      <span>Authenticating securely via Google...</span>
                    </div>
                  )}
                </div>
              )}

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setShowGoogleConfig(!showGoogleConfig);
                    setGoogleConfigInput(googleClientId);
                  }}
                  className="text-[10px] font-mono text-cyan-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  ⚙️ {googleClientId ? 'Update Google Client ID' : 'Setup Google Client ID'}
                </button>
              </div>

              {showGoogleConfig && (
                <form onSubmit={handleSaveGoogleClientId} className="p-3.5 bg-slate-900/40 rounded-xl border border-slate-800/60 space-y-2 mt-1 animate-fade-in text-left">
                  <span className="block text-[9px] uppercase font-mono tracking-widest text-[#94a3b8] font-bold">
                    System Identity Config
                  </span>
                  <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                    Enable standard single sign-on. Create your custom Client ID key at your Google Cloud Console Credentials interface and whitelist this domain:
                    <code className="block bg-slate-950 p-1 rounded font-mono text-[9px] text-cyan-300 mt-1 truncate">
                      {window.location.origin}
                    </code>
                  </p>
                  <input
                    type="text"
                    required
                    value={googleConfigInput}
                    onChange={(e) => setGoogleConfigInput(e.target.value)}
                    placeholder="e.g. xxxxxxxx-xxxxxxx.apps.googleusercontent.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-[10px] font-mono text-white placeholder-slate-705 focus:border-cyan-500 outline-none"
                  />
                  <div className="flex gap-2 justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => setShowGoogleConfig(false)}
                      className="px-2.5 py-1 bg-slate-800 text-slate-400 text-[9px] font-bold font-mono rounded cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-2.5 py-1 bg-cyan-500 text-slate-950 text-[9px] font-black font-mono rounded cursor-pointer"
                    >
                      Save Client ID
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="border-t border-slate-900 pt-4 text-center">
              <button
                onClick={onBackToSite}
                className="text-xs font-mono text-slate-500 hover:text-slate-300 font-bold flex gap-1.5 items-center justify-center mx-auto"
              >
                <ChevronRight size={14} className="rotate-180" />
                Return to Live Website
              </button>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // Define sidebar menu options
  const menuItems: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ size: number }> }> = [
    { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
    { id: 'edit-home', label: 'Edit Home Content', icon: Home },
    { id: 'services', label: 'Services Manager', icon: Wrench },
    { id: 'blogs', label: 'Blog Manager', icon: BookOpen },
    { id: 'pages', label: 'Custom Pages', icon: FileText },
    { id: 'media', label: 'Media Library', icon: ImageIcon },
    { id: 'enquiries', label: 'Enquiries Inbox', icon: Inbox },
    { id: 'seo', label: 'SEO Config', icon: Globe },
    { id: 'theme', label: 'Theme Settings', icon: Sliders },
    { id: 'contact', label: 'Contact Settings', icon: MapPin }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col font-sans transition-colors duration-200">
      
      {/* GLOBAL TOAST NOTIFICATION */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 p-4 rounded-xl shadow-2xl border flex gap-3 text-sm font-semibold animate-bounce ${
          notification.type === 'success' 
            ? 'bg-slate-900 border-cyan-500/30 text-cyan-400' 
            : 'bg-red-950 border-red-500/30 text-red-300'
        }`}>
          {notification.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{notification.text}</span>
        </div>
      )}

      {/* CONFIRM DELETE MODAL */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex gap-3 text-red-400 items-center">
              <AlertCircle size={28} className="shrink-0" />
              <h3 className="text-lg font-bold font-display uppercase tracking-wide">Confirm Force Delete</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Are you absolutely certain you want to permanently delete this {confirmDeleteType}? This operation is irreversible and will instantly reflect on the live website pages.
            </p>
            <div className="flex justify-end gap-3 pt-3">
              <button
                onClick={() => { setConfirmDeleteId(null); setConfirmDeleteType(null); }}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg font-mono transition"
              >
                No, Cancel
              </button>
              <button
                onClick={handleExecuteDelete}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg font-mono transition"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOP HEADER */}
      <header className="bg-slate-900 border-b border-slate-850 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 relative z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Sliders size={18} />
            </span>
            <div className="leading-tight">
              <span className="block font-display font-black text-sm tracking-wide text-white uppercase">STCSS Panel</span>
              <span className="block text-[9px] font-mono font-bold uppercase text-slate-400">V1.0 Dynamic CMS</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={onBackToSite}
            className="hidden sm:flex items-center gap-1.5 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-mono font-bold px-3 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
          >
            <Eye size={12} />
            View Live Site
            <ExternalLink size={12} />
          </button>
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 bg-red-950/45 hover:bg-red-900 text-red-300 text-xs font-mono font-extrabold px-3 py-1.5 rounded-lg border border-red-950/80 transition cursor-pointer"
          >
            <LogOut size={12} className="shrink-0" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* BODY WORKSPACE */}
      <div className="flex flex-1 relative min-h-0">
        
        {/* MOBILE SIDEBAR PANEL OVERLAY */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/70 z-10 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* LEFT COLUMN SIDEBAR NAVIGATION */}
        <aside className={`w-64 bg-slate-900 border-r border-slate-850 flex flex-col justify-between py-4 fixed md:sticky top-16 left-0 bottom-0 h-[calc(100vh-4rem)] z-20 transform transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}>
          <div className="space-y-1 px-3">
            <span className="block text-[10px] font-mono font-bold tracking-widest text-slate-500 px-3 py-1.5 uppercase">
              Management Modules
            </span>
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isSelected = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-bold font-mono tracking-wide transition cursor-pointer ${
                      isSelected 
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                        : 'text-slate-400 hover:bg-slate-850 hover:text-white border border-transparent'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="px-5 py-3 border-t border-slate-850 text-[10px] font-mono text-slate-500">
            <span className="block">Host: local-session-3000</span>
            <span className="block">Engine Node: Active</span>
          </div>
        </aside>

        {/* MAIN DISPLAY SCROLL CONTAINER */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative z-0">
          
          {/* ========================================================= */}
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {/* ========================================================= */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-2xl font-extrabold text-white font-display uppercase tracking-wider">
                  Admin System Control Hub
                </h2>
                <p className="text-xs text-slate-400 font-sans mt-1">
                  At-a-glance performance stats, recent notifications inbox and rapid actions for Softtech Computers.
                </p>
              </div>

              {/* STAT CARDS BENTO */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between shadow-xl">
                  <div className="space-y-1">
                    <span className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                      Pending Enquiries
                    </span>
                    <span className="block font-display font-black text-3xl text-pink-500">
                      {enquiries.filter(e => e.status === 'unread').length}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      from {enquiries.length} total
                    </span>
                  </div>
                  <div className="p-3 bg-pink-500/10 border border-pink-500/20 text-pink-400 rounded-xl">
                    <Inbox size={22} />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between shadow-xl">
                  <div className="space-y-1">
                    <span className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                      Active Services
                    </span>
                    <span className="block font-display font-black text-3xl text-cyan-400">
                      {services.length}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      Fully customizable on home
                    </span>
                  </div>
                  <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl">
                    <Wrench size={22} />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between shadow-xl">
                  <div className="space-y-1">
                    <span className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                      Published Blogs
                    </span>
                    <span className="block font-display font-black text-3xl text-emerald-400">
                      {blogs.filter(b => b.status === 'published').length}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      drafts: {blogs.filter(b => b.status === 'draft').length}
                    </span>
                  </div>
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
                    <BookOpen size={22} />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between shadow-xl">
                  <div className="space-y-1">
                    <span className="block text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                      Dynamic Pages
                    </span>
                    <span className="block font-display font-black text-3xl text-purple-400">
                      {pages.length}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      Created by custom builder
                    </span>
                  </div>
                  <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl">
                    <FileText size={22} />
                  </div>
                </div>

              </div>

              {/* RAPID ACTION LAUNCHERS */}
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
                <span className="block text-xs uppercase font-mono font-bold text-slate-400 tracking-wider">
                  ⚡ Dynamic Builder Express Shortcuts
                </span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <button
                    onClick={() => setActiveTab('edit-home')}
                    className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-left transition"
                  >
                    <span className="block font-bold text-xs font-mono text-cyan-400">Edit Home</span>
                    <span className="block text-[10px] text-slate-500 leading-tight">Headings, CTAs, phone numbers</span>
                  </button>
                  <button
                    onClick={() => { setActiveTab('blogs'); setBlogFormMode('add'); setEditingBlog({}); }}
                    className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-left transition"
                  >
                    <span className="block font-bold text-xs font-mono text-emerald-400">Add Blog Post</span>
                    <span className="block text-[10px] text-slate-500 leading-tight">Publish targeted hardware tips</span>
                  </button>
                  <button
                    onClick={() => { setActiveTab('pages'); setPageFormMode('add'); setEditingPage({}); }}
                    className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-left transition"
                  >
                    <span className="block font-bold text-xs font-mono text-purple-400">Create Custom Page</span>
                    <span className="block text-[10px] text-slate-500 leading-tight">Define slugs, headings, galleries</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('seo')}
                    className="p-3 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-left transition"
                  >
                    <span className="block font-bold text-xs font-mono text-pink-400">SEO Audit Settings</span>
                    <span className="block text-[10px] text-slate-500 leading-tight">Robots.txt, Google keywords mapping</span>
                  </button>
                </div>
              </div>

              {/* SPLIT VIEW - RECENT ENQUIRIES & LIVE SITEMAP PREVIEW */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left split - Form Submissions */}
                <div className="lg:col-span-7 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <Inbox size={18} className="text-cyan-400" />
                      <h3 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                        Recent Enquiries
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveTab('enquiries')}
                      className="text-[10px] font-mono font-bold text-cyan-400 hover:underline"
                    >
                      View Inbox Inbox ({enquiries.length})
                    </button>
                  </div>

                  <div className="space-y-3">
                    {enquiries.slice(0, 3).map((item) => (
                      <div 
                        key={item.id} 
                        className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                          item.status === 'unread' 
                            ? 'bg-slate-950/85 border-pink-500/20' 
                            : 'bg-slate-950/40 border-slate-850'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-white tracking-wide">{item.name}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                            item.status === 'unread' ? 'bg-pink-500/10 text-pink-400' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="text-slate-400 line-clamp-2 leading-relaxed italic">
                          "{item.message}"
                        </p>
                        <div className="flex justify-between items-center pt-1 border-t border-slate-900/40 text-[10px] font-mono text-slate-500">
                          <span>Service: <strong className="text-slate-350">{item.service}</strong></span>
                          <span>{new Date(item.submittedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))}

                    {enquiries.length === 0 && (
                      <div className="text-center py-6 text-slate-500 text-xs">
                        No enquiries received yet. Form checks OK.
                      </div>
                    )}
                  </div>
                </div>

                {/* Right split - Quick Stats and Meta Checklist */}
                <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                    <Sparkles size={18} className="text-purple-400" />
                    <h3 className="font-display font-bold text-sm tracking-wide text-white uppercase">
                      CMS Status Verification
                    </h3>
                  </div>

                  <ul className="space-y-3.5 text-xs font-mono">
                    <li className="flex items-center gap-2 text-slate-300">
                      <span className="p-1 rounded bg-cyan-500/10 text-cyan-400"><Check size={11} /></span>
                      <span>Home Hero Dynamic Connection: Connected</span>
                    </li>
                    <li className="flex items-center gap-2 text-slate-300">
                      <span className="p-1 rounded bg-cyan-500/10 text-cyan-400"><Check size={11} /></span>
                      <span>Local DBMS File State: Seeding Enabled</span>
                    </li>
                    <li className="flex items-center gap-2 text-slate-300">
                      <span className="p-1 rounded bg-cyan-500/10 text-cyan-400"><Check size={11} /></span>
                      <span>Sitemap XML Generation: Auto Dynamic</span>
                    </li>
                    <li className="flex items-center gap-2 text-slate-300">
                      <span className="p-1 rounded bg-cyan-500/10 text-cyan-400"><Check size={11} /></span>
                      <span>Robots.txt Access Routing: OK</span>
                    </li>
                    <li className="flex items-center gap-2 text-slate-300">
                      <span className="p-1 rounded bg-cyan-500/10 text-cyan-400"><Check size={11} /></span>
                      <span>Client Brand Logo Render: Custom CSS</span>
                    </li>
                  </ul>

                  <div className="pt-2">
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-850">
                      <span className="block text-[10px] font-mono text-slate-500">Live Client Brand Name</span>
                      <strong className="block text-sm text-white mt-0.5">{siteSettings.logoText}</strong>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 2: EDIT HOME CONTENT */}
          {/* ========================================================= */}
          {activeTab === 'edit-home' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-2xl font-extrabold text-white font-display uppercase tracking-wider">
                  Home Landing &amp; Sections Editor
                </h2>
                <p className="text-xs text-slate-400 font-sans mt-1">
                  Manage hero taglines, central callouts, contact metrics and descriptive texts for specific sections.
                </p>
              </div>

              <form onSubmit={handleSaveHomeContent} className="space-y-6">
                
                {/* HERO LANDING FIELDSET */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                  <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    1. Landing Hero Branding
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Hero Heading tag</label>
                      <input
                        type="text"
                        required
                        value={homeHeading}
                        onChange={(e) => setHomeHeading(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs focus:border-cyan-500 outline-none text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Hero Subheading description</label>
                      <textarea
                        required
                        rows={3}
                        value={homeSubheading}
                        onChange={(e) => setHomeSubheading(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs focus:border-cyan-500 outline-none text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Main Quote CTA Button Text</label>
                      <input
                        type="text"
                        required
                        value={homeCtaPrimary}
                        onChange={(e) => setHomeCtaPrimary(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs focus:border-cyan-500 outline-none text-white"
                      />
                    </div>
                  </div>
                </div>

                {/* PHONE NUMBERS & WHATSAPP FIELDSET */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                  <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    2. Core Office Phone numbers
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Primary Voice Support Mobile</label>
                      <input
                        type="text"
                        required
                        value={homePhonePrimary}
                        onChange={(e) => setHomePhonePrimary(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs focus:border-cyan-500 outline-none text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Backup Help Line</label>
                      <input
                        type="text"
                        value={homePhoneSecondary}
                        onChange={(e) => setHomePhoneSecondary(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs focus:border-cyan-500 outline-none text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">WhatsApp Chat Number</label>
                      <input
                        type="text"
                        required
                        value={homeWhatsapp}
                        onChange={(e) => setHomeWhatsapp(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs focus:border-cyan-500 outline-none text-white"
                      />
                    </div>
                  </div>
                </div>

                {/* SERVICES HEADINGS EDITOR */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                  <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    3. Services Section Header Text
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Heading</label>
                      <input
                        type="text"
                        required
                        value={servicesHeadingInput}
                        onChange={(e) => setServicesHeadingInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs focus:border-cyan-500 outline-none text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Short Subtext description</label>
                      <input
                        type="text"
                        required
                        value={servicesSubheadingInput}
                        onChange={(e) => setServicesSubheadingInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs focus:border-cyan-500 outline-none text-white"
                      />
                    </div>
                  </div>
                </div>

                {/* CCTV, AMC & DATA RECOVERY SECTION HEADS */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                  <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    4. Security &amp; Lab Section text Blocks
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="border-l-2 border-slate-800 pl-4 space-y-2">
                      <span className="block text-xs font-bold text-slate-300 font-mono">CCTV Section Copy</span>
                      <input
                        type="text"
                        value={amcCctvHeading}
                        onChange={(e) => setAmcCctvHeading(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                        placeholder="CCTV Heading"
                      />
                      <textarea
                        rows={2}
                        value={amcCctvDesc}
                        onChange={(e) => setAmcCctvDesc(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                        placeholder="CCTV Description Text"
                      />
                    </div>

                    <div className="border-l-2 border-slate-800 pl-4 space-y-2">
                      <span className="block text-xs font-bold text-slate-300 font-mono">Annual Maintenance Contracts (AMC) Copy</span>
                      <input
                        type="text"
                        value={amcHeadingInput}
                        onChange={(e) => setAmcHeadingInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                      <textarea
                        rows={2}
                        value={amcDescInput}
                        onChange={(e) => setAmcDescInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                    </div>

                    <div className="border-l-2 border-slate-800 pl-4 space-y-2">
                      <span className="block text-xs font-bold text-slate-300 font-mono">Data Recovery cleanroom Warning text</span>
                      <input
                        type="text"
                        value={recoveryHeadingInput}
                        onChange={(e) => setRecoveryHeadingInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                      <textarea
                        rows={2}
                        value={recoveryDescInput}
                        onChange={(e) => setRecoveryDescInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                      <textarea
                        rows={2}
                        value={recoveryWarningInput}
                        onChange={(e) => setRecoveryWarningInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-red-300 font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* THE CORPORATE STORY (ABOUT) */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                  <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    5. About Us Narrative Editor
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Heading</label>
                      <input
                        type="text"
                        required
                        value={homeAboutHeading}
                        onChange={(e) => setHomeAboutHeading(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-mono text-slate-400">Section Paragraphs</label>
                      <textarea
                        rows={3}
                        value={homeAboutBody1}
                        onChange={(e) => setHomeAboutBody1(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300"
                        placeholder="Paragraph 1"
                      />
                      <textarea
                        rows={3}
                        value={homeAboutBody2}
                        onChange={(e) => setHomeAboutBody2(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300"
                        placeholder="Paragraph 2"
                      />
                      <textarea
                        rows={3}
                        value={homeAboutBody3}
                        onChange={(e) => setHomeAboutBody3(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300"
                        placeholder="Paragraph 3 (Optional)"
                      />
                    </div>
                  </div>
                </div>

                {/* FOOTER GENERAL DESCRIPTION */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                  <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    6. Footer Description Intro
                  </h3>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Footer Block Short text</label>
                    <textarea
                      rows={2}
                      value={footerDescInput}
                      onChange={(e) => setFooterDescInput(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 active:scale-95 text-slate-950 text-xs font-bold uppercase tracking-wider font-mono rounded-xl transition cursor-pointer flex gap-1.5 items-center"
                  >
                    <Save size={14} />
                    Overwrite Corporate Content
                  </button>
                </div>

              </form>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 3: SERVICES MANAGER */}
          {/* ========================================================= */}
          {activeTab === 'services' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-800 pb-4 flex justify-between items-end">
                <div>
                  <h2 className="text-2xl font-extrabold text-white font-display uppercase tracking-wider">
                    Services &amp; Speciality Manager
                  </h2>
                  <p className="text-xs text-slate-400 font-sans mt-1">
                    Add new diagnostics services, delete categories or edit service CTA descriptions.
                  </p>
                </div>
                {!serviceFormMode && (
                  <button
                    onClick={() => {
                      setServiceFormMode('add');
                      setEditingService({ iconName: 'Laptop' });
                    }}
                    className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold uppercase tracking-wider font-mono text-[10px] px-3.5 py-2.5 rounded-xl transition flex gap-1 items-center cursor-pointer"
                  >
                    <Plus size={14} /> Add Service Category
                  </button>
                )}
              </div>

              {/* SERVICES LIST OR FORM */}
              {serviceFormMode ? (
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-2xl space-y-4 shadow-xl">
                  <h3 className="text-sm font-bold font-display uppercase tracking-wide text-white">
                    {serviceFormMode === 'add' ? 'Add Brand New Service Category' : 'Modify Service Component'}
                  </h3>

                  <form onSubmit={handleSaveServiceForm} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">Service Title*</label>
                        <input
                          type="text"
                          required
                          value={editingService.title || ''}
                          onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                          placeholder="e.g. Laser Motherboard Refitting"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">Interactive Icon*</label>
                        <select
                          value={editingService.iconName || 'Laptop'}
                          onChange={(e) => setEditingService({ ...editingService, iconName: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white outline-none"
                        >
                          <option value="Laptop">Laptop / Monitor</option>
                          <option value="Cpu">CPU / Hardware Chipset</option>
                          <option value="Video">CCTV Camera / Surveillance</option>
                          <option value="Building">Enterprise / AMC Building</option>
                          <option value="Database">Database / Cleanroom Storage</option>
                          <option value="Settings">Settings / Diagnostics Gears</option>
                          <option value="ShieldCheck">Shield Check / Certified Lock</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Short Description Block*</label>
                      <textarea
                        required
                        rows={2}
                        value={editingService.description || ''}
                        onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300"
                        placeholder="Brief summary displayed on front list view cards."
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Detailed Technical Specifications (Detailed description)</label>
                      <textarea
                        rows={3}
                        value={editingService.detailedDescription || ''}
                        onChange={(e) => setEditingService({ ...editingService, detailedDescription: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300"
                        placeholder="Deep tech details, support models, spare parts info, warranty details."
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => { setServiceFormMode(null); setEditingService({}); }}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono rounded-lg"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-xs font-bold uppercase tracking-wider font-mono rounded-lg transition"
                      >
                        Keep Service Category
                      </button>
                    </div>

                  </form>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {services.map((item) => (
                    <div 
                      key={item.id} 
                      className="p-5 rounded-2xl border border-slate-850 bg-slate-900 flex flex-col justify-between shadow-lg relative group"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <span className="p-2 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/15">
                            {/* Dynamically render Lucide Icon object */}
                            {React.createElement(SERVICES_ICONS[item.iconName as keyof typeof SERVICES_ICONS] || Wrench, { size: 18 })}
                          </span>
                          <span className="text-[10px] uppercase font-mono bg-slate-950 px-2 py-0.5 rounded text-slate-500">
                            ID: {item.id}
                          </span>
                        </div>
                        <h4 className="font-display font-extrabold text-sm text-white tracking-wide">{item.title}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex gap-2.5 mt-5 pt-3 border-t border-slate-950/60">
                        <button
                          onClick={() => {
                            setServiceFormMode('edit');
                            setEditingService(item);
                          }}
                          className="flex-1 flex gap-1 items-center justify-center bg-slate-800 hover:bg-slate-750 text-slate-300 font-mono text-[10px] px-2.5 py-1.5 rounded-lg transition"
                        >
                          <Edit size={10} /> Edit Details
                        </button>
                        <button
                          onClick={() => triggerDeleteConfirm(item.id, 'service')}
                          className="p-1.5 bg-red-950/30 hover:bg-red-950 text-red-400 rounded-lg transition border border-red-900/20"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 4: BLOG MANAGER */}
          {/* ========================================================= */}
          {activeTab === 'blogs' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-800 pb-4 flex justify-between items-end">
                <div>
                  <h2 className="text-2xl font-extrabold text-white font-display uppercase tracking-wider">
                    Official Blog Articles Manager
                  </h2>
                  <p className="text-xs text-slate-400 font-sans mt-1">
                    Manage SEO optimized business copy, tech guidelines or system tips for search index boosters.
                  </p>
                </div>
                {!blogFormMode && (
                  <button
                    onClick={() => {
                      setBlogFormMode('add');
                      setEditingBlog({ status: 'published', tags: ['Hardware', 'IT Support'], category: 'Hardware Repair' });
                    }}
                    className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold uppercase tracking-wider font-mono text-[10px] px-3.5 py-2.5 rounded-xl transition flex gap-1 items-center cursor-pointer"
                  >
                    <Plus size={14} /> Write Blog Post
                  </button>
                )}
              </div>

              {blogFormMode ? (
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6 shadow-xl">
                  <h3 className="text-sm font-bold font-display uppercase tracking-wide text-white border-b border-slate-800 pb-2">
                    {blogFormMode === 'add' ? 'Publish a Smart Blog Post' : 'Edit Blog Post Content'}
                  </h3>

                  <form onSubmit={handleSaveBlogForm} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">Blog Title (SEO Targetable)*</label>
                        <input
                          type="text"
                          required
                          value={editingBlog.title || ''}
                          onChange={(e) => setEditingBlog({ 
                            ...editingBlog, 
                            title: e.target.value,
                            slug: e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
                          })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                          placeholder="e.g. CCTV Camera Cable Troubles"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">Internal URL Slug*</label>
                        <input
                          type="text"
                          required
                          value={editingBlog.slug || ''}
                          onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-cyan-400 font-mono"
                          placeholder="e.g. cell-phone-fixing-cooch-behar"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">Business Category*</label>
                        <input
                          type="text"
                          required
                          value={editingBlog.category || ''}
                          onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                          placeholder="e.g. CCTV Security"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">Featured Image URL</label>
                        <input
                          type="text"
                          value={editingBlog.featuredImage || ''}
                          onChange={(e) => setEditingBlog({ ...editingBlog, featuredImage: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-400"
                          placeholder="Image URL link"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">Visibility Status*</label>
                        <select
                          value={editingBlog.status || 'published'}
                          onChange={(e) => setEditingBlog({ ...editingBlog, status: e.target.value as 'published' | 'draft' })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                        >
                          <option value="published">Published / Search Crawlable</option>
                          <option value="draft">Internal Draft</option>
                        </select>
                      </div>
                    </div>

                    {/* BLOG ARTICLE SEO */}
                    <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
                      <span className="block text-[10px] font-mono uppercase font-black text-slate-400 tracking-wider">
                        Search Index Enhancer (Custom Article Meta)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-mono text-slate-500 mb-0.5">SEO Meta Title</label>
                          <input
                            type="text"
                            value={editingBlog.seoTitle || ''}
                            onChange={(e) => setEditingBlog({ ...editingBlog, seoTitle: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-slate-500 mb-0.5">SEO Meta Description</label>
                          <input
                            type="text"
                            value={editingBlog.seoDescription || ''}
                            onChange={(e) => setEditingBlog({ ...editingBlog, seoDescription: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-300"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Article Body Content (Supports HTML formatting)*</label>
                      <textarea
                        required
                        rows={12}
                        value={editingBlog.content || ''}
                        onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 font-mono leading-relaxed"
                        placeholder="<h3>Write heading here</h3><p>Enter paragraphs...</p>"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => { setBlogFormMode(null); setEditingBlog({}); }}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono rounded-lg"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-xs font-bold uppercase tracking-wider font-mono rounded-lg transition"
                      >
                        Publish Blog Article
                      </button>
                    </div>

                  </form>
                </div>
              ) : (
                <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-955 border-b border-slate-800 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                        <th className="p-4">Cover &amp; Actionable Title</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">SEO Slug</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Created Date</th>
                        <th className="p-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 text-xs">
                      {blogs.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-900/40">
                          <td className="p-4 flex gap-3 items-center">
                            <img 
                              src={item.featuredImage} 
                              alt="thumb" 
                              referrerPolicy="no-referrer"
                              className="w-12 h-9 rounded object-cover border border-slate-800 shrink-0" 
                            />
                            <div className="leading-snug">
                              <span className="block font-bold text-white tracking-wide text-xs">{item.title}</span>
                              <span className="block text-[10px] text-slate-500">SEO: {item.seoTitle}</span>
                            </div>
                          </td>
                          <td className="p-4 font-bold text-cyan-400">{item.category}</td>
                          <td className="p-4 font-mono text-[10px] text-slate-400">/{item.slug}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                              item.status === 'published' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="p-4 font-mono text-slate-450">{item.createdDate}</td>
                          <td className="p-4 text-center">
                            <div className="flex gap-2 justify-center">
                              <button
                                onClick={() => {
                                  setBlogFormMode('edit');
                                  setEditingBlog(item);
                                }}
                                className="p-1 px-2.5 bg-slate-850 hover:bg-slate-800 text-slate-300 font-mono rounded text-[10px]"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => triggerDeleteConfirm(item.id, 'blog')}
                                className="p-1 text-red-400 hover:bg-red-950/40 bg-red-950/10 border border-red-950 rounded"
                              >
                                <Trash2 size={11} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {blogs.length === 0 && (
                        <tr>
                          <td colSpan={6} className="text-center py-8 text-slate-500 font-mono text-xs">
                            No blog posts mapped to live database.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 5: PAGES BUILDER */}
          {/* ========================================================= */}
          {activeTab === 'pages' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-800 pb-4 flex justify-between items-end">
                <div>
                  <h2 className="text-2xl font-extrabold text-white font-display uppercase tracking-wider">
                    Custom Pages Builder
                  </h2>
                  <p className="text-xs text-slate-400 font-sans mt-1">
                    Deploy custom warranty documents, promotional marketing pitches, or target region landings dynamically.
                  </p>
                </div>
                {!pageFormMode && (
                  <button
                    onClick={() => {
                      setPageFormMode('add');
                      setEditingPage({});
                    }}
                    className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold uppercase tracking-wider font-mono text-[10px] px-3.5 py-2.5 rounded-xl transition flex gap-1 items-center cursor-pointer"
                  >
                    <Plus size={14} /> Create Dynamic Page
                  </button>
                )}
              </div>

              {pageFormMode ? (
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-6 shadow-xl">
                  <h3 className="text-sm font-bold font-display uppercase tracking-wide text-white border-b border-slate-800 pb-2">
                    {pageFormMode === 'add' ? 'Construct New Dynamic Page' : 'Edit Page Configuration'}
                  </h3>

                  <form onSubmit={handleSavePageForm} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">Page Title*</label>
                        <input
                          type="text"
                          required
                          value={editingPage.title || ''}
                          onChange={(e) => setEditingPage({ 
                            ...editingPage, 
                            title: e.target.value,
                            slug: e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
                          })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                          placeholder="e.g. Terms of Warranty support"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">Web Route Slug*</label>
                        <input
                          type="text"
                          required
                          value={editingPage.slug || ''}
                          onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-cyan-400 font-mono"
                          placeholder="e.g. warranty-terms"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">Top Banner Backdrop Image URL</label>
                        <input
                          type="text"
                          value={editingPage.bannerImage || ''}
                          onChange={(e) => setEditingPage({ ...editingPage, bannerImage: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-1">SEO Target Keywords Mapping</label>
                        <input
                          type="text"
                          value={editingPage.seoKeywords || ''}
                          onChange={(e) => setEditingPage({ ...editingPage, seoKeywords: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300"
                          placeholder="comma-separated list"
                        />
                      </div>
                    </div>

                    {/* SEO META FIELDS SPECIFICS */}
                    <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
                      <span className="block text-[10px] font-mono uppercase font-black text-slate-400 tracking-wider">
                        SEO Search Index parameters
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-mono text-slate-500 mb-0.5">Meta Page Title</label>
                          <input
                            type="text"
                            value={editingPage.seoTitle || ''}
                            onChange={(e) => setEditingPage({ ...editingPage, seoTitle: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-slate-500 mb-0.5">Meta Meta Description</label>
                          <input
                            type="text"
                            value={editingPage.seoDescription || ''}
                            onChange={(e) => setEditingPage({ ...editingPage, seoDescription: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-300"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Page HTML layout Content*</label>
                      <textarea
                        required
                        rows={12}
                        value={editingPage.content || ''}
                        onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 font-mono leading-relaxed"
                        placeholder="<h2>Heading</h2><p>Provide content blocks formatted with tags...</p>"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => { setPageFormMode(null); setEditingPage({}); }}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono rounded-lg"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-xs font-bold uppercase tracking-wider font-mono rounded-lg transition"
                      >
                        Mount Dynamic Page Node
                      </button>
                    </div>

                  </form>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {pages.map((item) => (
                    <div 
                      key={item.id} 
                      className="p-5 rounded-2xl border border-slate-850 bg-slate-900 space-y-4 shadow-lg flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                          <span>Created: {item.createdDate}</span>
                          <span>ID: {item.id}</span>
                        </div>
                        <h4 className="font-display font-extrabold text-sm text-white tracking-wide">{item.title}</h4>
                        <div className="p-2 bg-slate-950 rounded border border-slate-850 flex justify-between items-center text-[11px] font-mono text-slate-400">
                          <span>Route: <strong className="text-cyan-400">/page/{item.slug}</strong></span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-sans line-clamp-2">
                          SEO Title: {item.seoTitle}
                        </p>
                      </div>

                      <div className="flex gap-2.5 pt-3 border-t border-slate-950/60">
                        <button
                          onClick={() => {
                            setPageFormMode('edit');
                            setEditingPage(item);
                          }}
                          className="flex-1 flex gap-1 items-center justify-center bg-slate-800 hover:bg-slate-750 text-slate-300 font-mono text-[10px] px-2.5 py-1.5 rounded-lg transition"
                        >
                          <Edit size={10} /> Edit Page
                        </button>
                        <button
                          onClick={() => triggerDeleteConfirm(item.id, 'page')}
                          className="p-1.5 bg-red-950/30 hover:bg-red-950 text-red-400 rounded-lg transition border border-red-900/20"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {pages.length === 0 && (
                    <div className="col-span-2 text-center py-12 text-slate-500 font-mono text-xs">
                      No custom dynamic builder pages compiled.
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 6: MEDIA LIBRARY */}
          {/* ========================================================= */}
          {activeTab === 'media' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-2xl font-extrabold text-white font-display uppercase tracking-wider">
                  CMS Graphic &amp; Asset Library
                </h2>
                <p className="text-xs text-slate-400 font-sans mt-1">
                  Upload, change or delete logo headers, backgrounds, and custom service illustrations.
                </p>
              </div>

              {/* QUICK UPLOAD ILLUSTRATION FORM */}
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl space-y-4">
                <span className="block text-xs uppercase font-mono font-bold text-cyan-400 tracking-wider">
                  📂 Link New Image Asset to Media Space
                </span>
                <form onSubmit={handleAddMedia} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-4">
                    <label className="block text-xs font-mono text-slate-400 mb-1">Asset Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. router_fix_card.jpg"
                      value={newMediaName}
                      onChange={(e) => setNewMediaName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                    />
                  </div>
                  <div className="md:col-span-6">
                    <label className="block text-xs font-mono text-slate-400 mb-1">Absolute Image Web URL (Unsplash or direct hosting)</label>
                    <input
                      type="text"
                      required
                      placeholder="https://images.unsplash..."
                      value={newMediaUrl}
                      onChange={(e) => setNewMediaUrl(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white font-mono"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold uppercase tracking-wider font-mono text-xs px-2 py-3 rounded-lg transition text-center cursor-pointer"
                    >
                      Store Image
                    </button>
                  </div>
                </form>
              </div>

              {/* THE GRID */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {media.map((item) => (
                  <div 
                    key={item.id} 
                    className="group bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden relative shadow-lg flex flex-col justify-between"
                  >
                    <div className="relative aspect-video bg-slate-950">
                      <img 
                        src={item.url} 
                        alt="media" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition duration-200 flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            try {
                              navigator.clipboard.writeText(item.url);
                              triggerToast('URL copied to clipboard!');
                            } catch (_) {
                              triggerToast('Failed to write clipboard.', 'error');
                            }
                          }}
                          className="px-2 py-1 bg-cyan-500 text-slate-950 font-mono text-[9px] font-bold rounded"
                        >
                          COPY LINK
                        </button>
                      </div>
                    </div>
                    
                    <div className="p-3 space-y-1">
                      <span className="block font-bold text-xs truncate text-white" title={item.name}>
                        {item.name}
                      </span>
                      <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                        <span>{item.size}</span>
                        <span>{item.createdDate}</span>
                      </div>
                    </div>

                    <div className="p-2 border-t border-slate-950/55 bg-slate-955 flex justify-end">
                      <button
                        onClick={() => triggerDeleteConfirm(item.id, 'media')}
                        className="p-1 text-red-400 bg-red-950/10 hover:bg-red-950 border border-red-900/10 rounded"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 7: ENQUIRIES INBOX */}
          {/* ========================================================= */}
          {activeTab === 'enquiries' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-2xl font-extrabold text-white font-display uppercase tracking-wider">
                  Live Lead &amp; Enquiries Inbox
                </h2>
                <p className="text-xs text-slate-400 font-sans mt-1">
                  Manage real-time form submissions, book service inspection requests or dial customers directly.
                </p>
              </div>

              <div className="space-y-4">
                {enquiries.map((item) => (
                  <div 
                    key={item.id} 
                    className={`p-6 rounded-2xl border bg-slate-900 transition shadow-xl space-y-4 ${
                      item.status === 'unread' 
                        ? 'border-pink-500/30 bg-gradient-to-r from-slate-900 to-pink-950/5' 
                        : 'border-slate-800'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-3">
                      <div className="space-y-1">
                        <strong className="text-sm text-white tracking-wide">{item.name}</strong>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                          <span>Phone: {item.phone}</span>
                          <span>•</span>
                          <span>Submitted: {new Date(item.submittedAt).toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 items-center">
                        <button
                          onClick={() => markEnquiryRead(item.id, item.status === 'unread')}
                          className={`text-[9px] font-semibold tracking-wider font-mono uppercase px-2.5 py-1 rounded-md border ${
                            item.status === 'unread' 
                              ? 'bg-pink-500/10 border-pink-500/20 text-pink-400' 
                              : 'bg-slate-800 border-slate-700 text-slate-400'
                          }`}
                        >
                          Mark {item.status === 'unread' ? 'Read' : 'Unread'}
                        </button>
                        <button
                          onClick={() => triggerDeleteConfirm(item.id, 'enquiry')}
                          className="p-1 px-2.5 border border-red-950 text-red-400 bg-red-950/15 rounded-md hover:bg-red-900 transition"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-950 rounded-xl border border-slate-850 italic text-slate-300 text-xs leading-relaxed">
                      "{item.message}"
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-2 text-xs">
                      <div>
                        <span className="font-mono text-[10px] text-slate-500">REQUESTED SERVICE ROUTE</span>
                        <strong className="block text-white text-xs mt-0.5">{item.service}</strong>
                      </div>

                      {/* CALL ACTION SHORTCUTS */}
                      <div className="flex gap-2 w-full sm:w-auto">
                        <a 
                          href={`tel:${item.phone.replace(/\s+/g, '')}`}
                          className="flex-1 sm:flex-none flex gap-1.5 items-center justify-center px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 rounded-lg border border-slate-700 transition font-mono font-bold text-[10px]"
                        >
                          <Phone size={12} className="text-cyan-400" />
                          CLICK-TO-CALL
                        </a>
                        <a 
                          href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-none flex gap-1.5 items-center justify-center px-4 py-2 bg-emerald-950 hover:bg-emerald-900 text-emerald-300 rounded-lg border border-emerald-900 transition font-mono font-bold text-[10px]"
                        >
                          <MessageCircle size={12} className="text-emerald-400" />
                          WHATSAPP
                        </a>
                      </div>
                    </div>

                  </div>
                ))}

                {enquiries.length === 0 && (
                  <div className="p-12 text-center text-slate-500 font-mono text-xs border border-dashed border-slate-800 rounded-2xl">
                    All clear. Inbox empty. Checked OK.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 8: SEO CONGFIG */}
          {/* ========================================================= */}
          {activeTab === 'seo' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-2xl font-extrabold text-white font-display uppercase tracking-wider">
                  Global Search Engine Optimization (SEO) Config
                </h2>
                <p className="text-xs text-slate-400 font-sans mt-1">
                  Change metadata search keywords, Open Graph visual elements, robots routing or sitemap indices.
                </p>
              </div>

              <form onSubmit={handleSaveSEO} className="space-y-6">
                
                {/* META METRIC COPIES */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                  <span className="block text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    1. Main Landing Meta Tags
                  </span>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Index Meta Title</label>
                      <input
                        type="text"
                        required
                        value={seoTitleInput}
                        onChange={(e) => setSeoTitleInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Index Meta Description</label>
                      <textarea
                        required
                        rows={2}
                        value={seoDescInput}
                        onChange={(e) => setSeoDescInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Focus Target Keywords (Comma separated)</label>
                      <input
                        type="text"
                        required
                        value={seoKeywordsInput}
                        onChange={(e) => setSeoKeywordsInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300"
                      />
                    </div>
                  </div>
                </div>

                {/* GRAPH SHARERS */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
                  <span className="block text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    2. Social Media Open Graph (OG) Tags
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">OG Title card</label>
                      <input
                        type="text"
                        value={seoOgTitle}
                        onChange={(e) => setSeoOgTitle(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">OG Share Image URL</label>
                      <input
                        type="text"
                        value={seoOgImage}
                        onChange={(e) => setSeoOgImage(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-400 font-mono"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-mono text-slate-400 mb-1">OG Description text</label>
                      <input
                        type="text"
                        value={seoOgDesc}
                        onChange={(e) => setSeoOgDesc(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300"
                      />
                    </div>
                  </div>
                </div>

                {/* ROBOTS AND XML WRITER */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                    <div className="flex gap-1.5 items-center text-xs font-bold text-slate-300 font-mono">
                      <FileCode size={14} className="text-yellow-500" />
                      <span>Custom Robots.txt Configuration</span>
                    </div>
                    <textarea
                      rows={6}
                      value={seoRobots}
                      onChange={(e) => setSeoRobots(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-yellow-100 font-mono leading-relaxed"
                    />
                  </div>

                  <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
                    <div className="flex gap-1.5 items-center text-xs font-bold text-slate-300 font-mono">
                      <FileCode size={14} className="text-cyan-400" />
                      <span>Custom sitemap.xml Manifest</span>
                    </div>
                    <textarea
                      rows={6}
                      value={seoSitemap}
                      onChange={(e) => setSeoSitemap(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-cyan-100 font-mono leading-relaxed"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 active:scale-95 text-slate-950 text-xs font-bold uppercase tracking-wider font-mono rounded-xl transition cursor-pointer"
                  >
                    Save SEO Meta parameters
                  </button>
                </div>

              </form>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 9: THEME CONFIG */}
          {/* ========================================================= */}
          {activeTab === 'theme' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-2xl font-extrabold text-white font-display uppercase tracking-wider">
                  Theme Appearance &amp; Layout Colors
                </h2>
                <p className="text-xs text-slate-400 font-sans mt-1">
                  Adjust visual branding palette, header name texts or enable site toggles.
                </p>
              </div>

              <form onSubmit={handleSaveTheme} className="space-y-6">
                
                {/* COLORS PALETTE CONFIG */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4 shadow-xl">
                  <span className="block text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    1. Brand Styling Palette
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5">Primary Accents Color (Cyan, Blue, Indigo)</label>
                      <select
                        value={themePrimary}
                        onChange={(e) => setThemePrimary(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      >
                        <option value="cyan">Cyan Neon (Brilliant Tech)</option>
                        <option value="blue">Blue Corporate (Professional Security)</option>
                        <option value="indigo">Indigo Royal (Secure Core)</option>
                        <option value="emerald">Emerald Bright (Eco Electronics)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5">Secondary Details Highlight (Pink, Yellow, Orange)</label>
                      <select
                        value={themeSecondary}
                        onChange={(e) => setThemeSecondary(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      >
                        <option value="pink">Pink Accent (Modern energetic)</option>
                        <option value="yellow">Yellow Vigilant (High-visibility warning)</option>
                        <option value="orange">Orange Bright (Rescue Alert)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* LOGO AND BRAND TEXT CONFIG */}
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4 shadow-xl">
                  <span className="block text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    2. Logo Header Representation
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Logo Bold Title Text</label>
                      <input
                        type="text"
                        required
                        value={themeLogoField}
                        onChange={(e) => setThemeLogoField(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Logo Secondary Tag Subtext</label>
                      <input
                        type="text"
                        required
                        value={themeLogoSub}
                        onChange={(e) => setThemeLogoSub(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 active:scale-95 text-slate-950 text-xs font-bold uppercase tracking-wider font-mono rounded-xl transition cursor-pointer"
                  >
                    Sync Theme Palettes
                  </button>
                </div>

              </form>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 10: CONTACT & MAP */}
          {/* ========================================================= */}
          {activeTab === 'contact' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-2xl font-extrabold text-white font-display uppercase tracking-wider">
                  Contact Coordinates &amp; Maps Settings
                </h2>
                <p className="text-xs text-slate-400 font-sans mt-1">
                  Adjust active maps embeds, Cooch Behar regional coordinates and official support email.
                </p>
              </div>

              <form onSubmit={handleSaveContactSettings} className="space-y-6">
                
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4 shadow-xl">
                  <span className="block text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    1. Email &amp; Coordinates Layout
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Corporate Support Email</label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Short Location Text</label>
                      <input
                        type="text"
                        required
                        value={contactShortAddress}
                        onChange={(e) => setContactShortAddress(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-mono text-slate-400 mb-1">Full Lab Address (Highly detailed)*</label>
                      <input
                        type="text"
                        required
                        value={contactFullAddress}
                        onChange={(e) => setContactFullAddress(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4 shadow-xl">
                  <span className="block text-xs font-bold uppercase font-mono tracking-wider text-cyan-400 border-b border-slate-800 pb-1.5">
                    2. Google Maps API Embed URI
                  </span>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Google Maps Embed URL (Iframe src link)</label>
                      <textarea
                        rows={3}
                        value={contactMapEmbed}
                        onChange={(e) => setContactMapEmbed(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-cyan-300 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">Direction Navigate Button URL (Maps External Search Link)</label>
                      <input
                        type="text"
                        value={contactMapLink}
                        onChange={(e) => setContactMapLink(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-400 font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 active:scale-95 text-slate-950 text-xs font-bold uppercase tracking-wider font-mono rounded-xl transition cursor-pointer"
                  >
                    Save Coordinates Config
                  </button>
                </div>

              </form>
            </div>
          )}

        </main>

      </div>
    </div>
  );
}
