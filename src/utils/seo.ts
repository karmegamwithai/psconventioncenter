import { useEffect } from 'react';

export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  jsonLd?: Record<string, unknown>;
}

const DEFAULT_SEO = {
  title: 'PS Convention Center | Luxury Wedding & Event Venue in Palur, Tamil Nadu',
  description:
    'Premier luxury convention center and wedding venue located in Palur Village, Tamil Nadu. Features 600+ Seats capacity, centralized air conditioning, guest rooms, and an interactive availability calendar booking engine.',
  ogImage: '/assets/aistudio/padmasena_color_logo_1b5dd097.png',
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string): HTMLMetaElement {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
  return el;
}

function upsertCanonical(href: string): HTMLLinkElement {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
  return link;
}

/**
 * Updates page-specific SEO tags (title, meta description, OpenGraph, Twitter, canonical, and JSON-LD)
 * for About and Service routes, restoring the default document metadata on unmount.
 */
export function usePageSeo(config: PageSeoConfig): void {
  const { title, description, canonicalPath, ogImage, jsonLd } = config;
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${canonicalPath}`;
    const resolvedImage = ogImage
      ? ogImage.startsWith('http')
        ? ogImage
        : `${origin}${ogImage}`
      : `${origin}${DEFAULT_SEO.ogImage}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', 'index, follow');

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'PADMASENA Convention Center');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', resolvedImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    upsertCanonical(canonicalUrl);

    let scriptEl: HTMLScriptElement | null = null;
    if (serializedJsonLd) {
      scriptEl = document.head.querySelector<HTMLScriptElement>(
        'script[type="application/ld+json"][data-seo-page="true"]'
      );
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.type = 'application/ld+json';
        scriptEl.setAttribute('data-seo-page', 'true');
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = serializedJsonLd;
    }

    return () => {
      document.title = DEFAULT_SEO.title;
      upsertMeta('name', 'description', DEFAULT_SEO.description);
      upsertMeta('property', 'og:title', DEFAULT_SEO.title);
      upsertMeta('property', 'og:description', DEFAULT_SEO.description);
      upsertMeta('property', 'og:url', `${origin}${window.location.pathname}`);
      upsertMeta('property', 'og:image', `${origin}${DEFAULT_SEO.ogImage}`);
      upsertMeta('name', 'twitter:title', DEFAULT_SEO.title);
      upsertMeta('name', 'twitter:description', DEFAULT_SEO.description);

      const canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (canonicalEl) {
        canonicalEl.remove();
      }
      const existingScript = document.head.querySelector<HTMLScriptElement>(
        'script[type="application/ld+json"][data-seo-page="true"]'
      );
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [title, description, canonicalPath, ogImage, serializedJsonLd]);
}
