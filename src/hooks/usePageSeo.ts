import { useEffect } from 'react';

interface PageSeoOptions {
  title: string;
  description: string;
  path?: string;
}

/**
 * Updates per-route document title, meta description, Open Graph, and canonical URL
 * so every independent DELFORD Public School route carries accurate Pattukkottai SEO metadata.
 */
export function usePageSeo({ title, description, path = '/' }: PageSeoOptions) {
  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, content: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      if (element) {
        element.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
    updateMeta('meta[name="twitter:title"]', title);
    updateMeta('meta[name="twitter:description"]', description);

    const canonicalUrl = `https://www.delfordschool.com${path === '/' ? '/' : path}`;
    updateMeta('meta[property="og:url"]', canonicalUrl);

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }
  }, [title, description, path]);
}
