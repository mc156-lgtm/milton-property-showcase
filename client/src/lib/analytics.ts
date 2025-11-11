/**
 * Google Analytics 4 (GA4) Tracking Utility
 * 
 * Provides type-safe event tracking for conversion optimization.
 * All events follow GA4 recommended event naming conventions.
 */

// Extend Window interface for gtag
declare global {
  interface Window {
    gtag?: (
      command: 'config' | 'event' | 'set',
      targetId: string,
      config?: Record<string, any>
    ) => void;
    dataLayer?: any[];
  }
}

/**
 * Initialize Google Analytics 4
 * Call this once in your app entry point
 */
export function initGA4(measurementId: string) {
  if (typeof window === 'undefined' || !measurementId) return;

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer!.push(arguments);
  };

  // Set default config
  window.gtag('config', measurementId, {
    send_page_view: false, // We'll handle page views manually
  });
}

/**
 * Track page view
 * Call this on route changes
 */
export function trackPageView(path: string, title?: string) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
  });
}

/**
 * Track PDF download
 */
export function trackPDFDownload(fileName: string, category: 'buyer_guide' | 'seller_checklist' | 'legal_document') {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'file_download', {
    file_name: fileName,
    file_extension: 'pdf',
    link_text: fileName,
    category: category,
  });

  // Also track as conversion
  window.gtag('event', 'generate_lead', {
    currency: 'USD',
    value: 10, // Assign value to lead magnet downloads
    lead_source: 'pdf_download',
    content_type: category,
  });
}

/**
 * Track phone number click
 */
export function trackPhoneClick(phoneNumber: string, location: string) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'contact', {
    method: 'phone',
    phone_number: phoneNumber,
    location: location, // e.g., 'header', 'footer', 'property_detail'
  });

  // Track as conversion
  window.gtag('event', 'generate_lead', {
    currency: 'USD',
    value: 50, // Phone calls are high-intent
    lead_source: 'phone_click',
    location: location,
  });
}

/**
 * Track email click
 */
export function trackEmailClick(email: string, location: string) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'contact', {
    method: 'email',
    email: email,
    location: location,
  });

  // Track as conversion
  window.gtag('event', 'generate_lead', {
    currency: 'USD',
    value: 30,
    lead_source: 'email_click',
    location: location,
  });
}

/**
 * Track Calendly booking button click
 */
export function trackCalendlyClick(location: string) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'schedule_consultation', {
    method: 'calendly',
    location: location,
  });

  // Track as high-value conversion
  window.gtag('event', 'generate_lead', {
    currency: 'USD',
    value: 100, // Scheduled consultations are highest intent
    lead_source: 'calendly',
    location: location,
  });
}

/**
 * Track property view
 */
export function trackPropertyView(propertyId: number, address: string, price: number, neighborhood?: string) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'view_item', {
    currency: 'USD',
    value: price,
    items: [{
      item_id: propertyId.toString(),
      item_name: address,
      item_category: neighborhood || 'NYC',
      price: price,
    }],
  });
}

/**
 * Track "View All Properties" button click
 */
export function trackViewPropertiesClick(location: string) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'view_item_list', {
    item_list_name: 'All Properties',
    location: location,
  });
}

/**
 * Track contact form submission
 */
export function trackFormSubmission(formName: string, formLocation: string) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'form_submit', {
    form_name: formName,
    form_location: formLocation,
  });

  // Track as conversion
  window.gtag('event', 'generate_lead', {
    currency: 'USD',
    value: 75,
    lead_source: 'contact_form',
    form_name: formName,
  });
}

/**
 * Track social media click
 */
export function trackSocialClick(platform: string, location: string) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'social_click', {
    platform: platform,
    location: location,
  });
}

/**
 * Track search
 */
export function trackSearch(searchTerm: string, filters?: Record<string, any>) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'search', {
    search_term: searchTerm,
    ...filters,
  });
}

/**
 * Track custom event
 */
export function trackEvent(eventName: string, params?: Record<string, any>) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', eventName, params);
}
