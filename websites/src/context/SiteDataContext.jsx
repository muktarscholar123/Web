import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { companyApi } from '../services/api';
import { COMPANY_INFO } from '../data/company';
import { COMMODITIES, DEFAULT_PRODUCT_CATEGORIES } from '../data/commodities';
import { DEFAULT_SERVICE_CATEGORIES, SERVICES } from '../data/services';

const SiteDataContext = createContext(null);

function normalizeProduct(item) {
  const images =
    Array.isArray(item.images) && item.images.length > 0
      ? item.images
      : item.image
        ? [{ url: item.image, path: null, alt: item.imageAlt || item.name }]
        : [];
  return {
    ...item,
    slug: item.slug || item.id,
    images,
    image: images[0]?.url || '/images/commodity-maize.jpg',
    imageAlt: images[0]?.alt || item.name,
    availabilityStatus: item.availabilityStatus || 'upon_enquiry',
    availabilityText: item.availabilityText || item.availability || 'Subject to confirmation',
    specifications: Array.isArray(item.specifications) ? item.specifications : [],
  };
}

function normalizeService(item) {
  const images =
    Array.isArray(item.images) && item.images.length > 0
      ? item.images
      : item.image
        ? [{ url: item.image, path: null, alt: item.imageAlt || item.name || item.title }]
        : [];
  const name = item.name || item.title;
  return {
    ...item,
    name,
    title: name,
    slug: item.slug || item.id,
    images,
    image: images[0]?.url || '/images/hero-agriculture.jpg',
    imageAlt: images[0]?.alt || name,
    benefits: Array.isArray(item.benefits)
      ? item.benefits
      : Array.isArray(item.highlights)
        ? item.highlights
        : [],
    processSteps: Array.isArray(item.processSteps) ? item.processSteps : [],
  };
}

function mergeSiteContent(remote) {
  if (!remote) return COMPANY_INFO;
  return {
    ...COMPANY_INFO,
    ...remote,
    contact: {
      ...COMPANY_INFO.contact,
      ...(remote.contact || {}),
    },
    socialLinks: {
      ...COMPANY_INFO.socialLinks,
      ...(remote.socialLinks || {}),
    },
    businessObjectives:
      Array.isArray(remote.businessObjectives) && remote.businessObjectives.length > 0
        ? remote.businessObjectives
        : COMPANY_INFO.businessObjectives,
    whyChooseUs:
      Array.isArray(remote.whyChooseUs) && remote.whyChooseUs.length > 0
        ? remote.whyChooseUs
        : COMPANY_INFO.whyChooseUs,
    businessHighlights:
      Array.isArray(remote.businessHighlights) && remote.businessHighlights.length > 0
        ? remote.businessHighlights
        : COMPANY_INFO.businessHighlights,
  };
}

/**
 * Loads live published MUKSAFAL products, services, categories, and siteContent from the Express API.
 * Gracefully falls back to bundled MUKSAFAL defaults when backend/Firebase is unconfigured locally.
 */
export function SiteDataProvider({ children }) {
  const [products, setProducts] = useState(() => COMMODITIES.map(normalizeProduct));
  const [services, setServices] = useState(() => SERVICES.map(normalizeService));
  const [productCategories, setProductCategories] = useState(DEFAULT_PRODUCT_CATEGORIES);
  const [serviceCategories, setServiceCategories] = useState(DEFAULT_SERVICE_CATEGORIES);
  const [siteContent, setSiteContent] = useState(COMPANY_INFO);
  const [backendConnected, setBackendConnected] = useState(false);
  const [loading, setLoading] = useState(true);

  const refreshSiteData = useCallback(async () => {
    try {
      const [prodRes, svcRes, catRes, contentRes] = await Promise.all([
        companyApi.getProducts({ limit: 100 }),
        companyApi.getServices(),
        companyApi.getCategories(),
        companyApi.getSiteContent(),
      ]);

      if (Array.isArray(prodRes?.data) && prodRes.data.length > 0) {
        setProducts(prodRes.data.map(normalizeProduct));
      }
      if (Array.isArray(svcRes?.data) && svcRes.data.length > 0) {
        setServices(svcRes.data.map(normalizeService));
      }
      if (Array.isArray(catRes?.data?.productCategories) && catRes.data.productCategories.length > 0) {
        setProductCategories(catRes.data.productCategories);
      }
      if (Array.isArray(catRes?.data?.serviceCategories) && catRes.data.serviceCategories.length > 0) {
        setServiceCategories(catRes.data.serviceCategories);
      }
      if (contentRes?.data) {
        setSiteContent(mergeSiteContent(contentRes.data));
      }
      setBackendConnected(true);
    } catch {
      // Graceful fallback to bundled defaults when backend or Firebase is not yet configured
      setBackendConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  const value = useMemo(
    () => ({
      products,
      services,
      productCategories,
      serviceCategories,
      siteContent,
      backendConnected,
      loading,
      refreshSiteData,
    }),
    [
      products,
      services,
      productCategories,
      serviceCategories,
      siteContent,
      backendConnected,
      loading,
      refreshSiteData,
    ]
  );

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used inside a SiteDataProvider.');
  return ctx;
}
