/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, SiteSettings, BlogPost, CustomPage, EnquirySubmission, MediaItem, SEOSettings, ThemeConfig } from '../lib/db';
import { Service } from '../types';

interface DataContextType {
  siteSettings: SiteSettings;
  services: Service[];
  blogs: BlogPost[];
  pages: CustomPage[];
  enquiries: EnquirySubmission[];
  media: MediaItem[];
  seoSettings: SEOSettings;
  themeConfig: ThemeConfig;
  
  // Refresh and mutation utilities
  refreshData: () => void;
  updateSiteSettings: (settings: SiteSettings) => void;
  updateServices: (services: Service[]) => void;
  updateBlogs: (blogs: BlogPost[]) => void;
  updatePages: (pages: CustomPage[]) => void;
  updateSEOSettings: (settings: SEOSettings) => void;
  updateThemeConfig: (config: ThemeConfig) => void;
  
  // Custom single action triggers
  addServiceItem: (title: string, iconName: string, description: string, detailedDescription: string) => void;
  editServiceItem: (service: Service) => void;
  deleteServiceItem: (id: string) => void;
  
  addBlogItem: (title: string, slug: string, content: string, category: string, tags: string[], featuredImage: string, status: 'published' | 'draft', seoTitle: string, seoDescription: string) => void;
  editBlogItem: (blog: BlogPost) => void;
  deleteBlogItem: (id: string) => void;
  
  addPageItem: (title: string, slug: string, bannerImage: string, content: string, seoTitle: string, seoDescription: string, seoKeywords: string) => void;
  editPageItem: (page: CustomPage) => void;
  deletePageItem: (id: string) => void;
  
  addEnquiryItem: (name: string, phone: string, service: string, message: string) => void;
  markEnquiryRead: (id: string, read: boolean) => void;
  deleteEnquiryItem: (id: string) => void;
  
  addMediaItem: (name: string, url: string) => void;
  deleteMediaItem: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(db.getSiteSettings());
  const [services, setServices] = useState<Service[]>(db.getServices());
  const [blogs, setBlogs] = useState<BlogPost[]>(db.getBlogs());
  const [pages, setPages] = useState<CustomPage[]>(db.getPages());
  const [enquiries, setEnquiries] = useState<EnquirySubmission[]>(db.getEnquiries());
  const [media, setMedia] = useState<MediaItem[]>(db.getMedia());
  const [seoSettings, setSeoSettings] = useState<SEOSettings>(db.getSEOSettings());
  const [themeConfig, setThemeConfig] = useState<ThemeConfig>(db.getThemeConfig());

  const refreshData = () => {
    setSiteSettings(db.getSiteSettings());
    setServices(db.getServices());
    setBlogs(db.getBlogs());
    setPages(db.getPages());
    setEnquiries(db.getEnquiries());
    setMedia(db.getMedia());
    setSeoSettings(db.getSEOSettings());
    setThemeConfig(db.getThemeConfig());
  };

  useEffect(() => {
    // Listen to storage-related updates to sync state instantly
    window.addEventListener('stcss_db_update', refreshData);
    return () => {
      window.removeEventListener('stcss_db_update', refreshData);
    };
  }, []);

  const updateSiteSettings = (settings: SiteSettings) => {
    db.saveSiteSettings(settings);
    setSiteSettings(settings);
  };

  const updateServices = (updatedList: Service[]) => {
    db.saveServices(updatedList);
    setServices(updatedList);
  };

  const updateBlogs = (updatedList: BlogPost[]) => {
    db.saveBlogs(updatedList);
    setBlogs(updatedList);
  };

  const updatePages = (updatedList: CustomPage[]) => {
    db.savePages(updatedList);
    setPages(updatedList);
  };

  const updateSEOSettings = (settings: SEOSettings) => {
    db.saveSEOSettings(settings);
    setSeoSettings(settings);
    
    // Inject custom robots element or metadata dynamically
    try {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', settings.metaDescription);
      }
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute('content', settings.focusKeywords);
      }
      document.title = settings.metaTitle;
    } catch (e) {
      console.warn('DOM metadata update failed', e);
    }
  };

  const updateThemeConfig = (config: ThemeConfig) => {
    db.saveThemeConfig(config);
    setThemeConfig(config);
  };

  // Service item triggers
  const addServiceItem = (title: string, iconName: string, description: string, detailedDescription: string) => {
    db.addService({ title, iconName, description, detailedDescription });
    refreshData();
  };

  const editServiceItem = (service: Service) => {
    db.updateService(service);
    refreshData();
  };

  const deleteServiceItem = (id: string) => {
    db.deleteService(id);
    refreshData();
  };

  // Blog item triggers
  const addBlogItem = (
    title: string,
    slug: string,
    content: string,
    category: string,
    tags: string[],
    featuredImage: string,
    status: 'published' | 'draft',
    seoTitle: string,
    seoDescription: string
  ) => {
    db.addBlog({ title, slug, content, category, tags, featuredImage, status, seoTitle, seoDescription });
    refreshData();
  };

  const editBlogItem = (blog: BlogPost) => {
    db.updateBlog(blog);
    refreshData();
  };

  const deleteBlogItem = (id: string) => {
    db.deleteBlog(id);
    refreshData();
  };

  // Page item triggers
  const addPageItem = (
    title: string,
    slug: string,
    bannerImage: string,
    content: string,
    seoTitle: string,
    seoDescription: string,
    seoKeywords: string
  ) => {
    db.addPage({ title, slug, bannerImage, content, seoTitle, seoDescription, seoKeywords });
    refreshData();
  };

  const editPageItem = (page: CustomPage) => {
    db.updatePage(page);
    refreshData();
  };

  const deletePageItem = (id: string) => {
    db.deletePage(id);
    refreshData();
  };

  // Enquiry item triggers
  const addEnquiryItem = (name: string, phone: string, service: string, message: string) => {
    db.addEnquiry({ name, phone, service, message });
    refreshData();
  };

  const markEnquiryRead = (id: string, read: boolean) => {
    db.markEnquiry(id, read ? 'read' : 'unread');
    refreshData();
  };

  const deleteEnquiryItem = (id: string) => {
    db.deleteEnquiry(id);
    refreshData();
  };

  // Media Library triggers
  const addMediaItem = (name: string, url: string) => {
    db.addMediaItem(name, url);
    refreshData();
  };

  const deleteMediaItem = (id: string) => {
    db.deleteMediaItem(id);
    refreshData();
  };

  return (
    <DataContext.Provider
      value={{
        siteSettings,
        services,
        blogs,
        pages,
        enquiries,
        media,
        seoSettings,
        themeConfig,
        refreshData,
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
        addEnquiryItem,
        markEnquiryRead,
        deleteEnquiryItem,
        addMediaItem,
        deleteMediaItem,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
