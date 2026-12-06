import React, { useEffect } from 'react';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export const SeoHead: React.FC<SeoHeadProps> = ({ title, description, path, schema }) => {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) el.setAttribute('property', prop);
        } else {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) el.setAttribute('name', name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);

    const canonicalUrl = `${window.location.origin}${path}`;
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;

    // Remove previous dynamic schema tags
    document
      .querySelectorAll('script[data-dynamic-schema="true"]')
      .forEach((node) => node.remove());

    if (schema) {
      const items = Array.isArray(schema) ? schema : [schema];
      items.forEach((item) => {
        const script = document.createElement('script');
        script.setAttribute('data-dynamic-schema', 'true');
        script.type = 'application/ld+json';
        const payload = item['@context']
          ? item
          : { '@context': 'https://schema.org', ...item };
        script.textContent = JSON.stringify(payload);
        document.head.appendChild(script);
      });
    }

    return () => {
      document
        .querySelectorAll('script[data-dynamic-schema="true"]')
        .forEach((node) => node.remove());
    };
  }, [title, description, path, schema]);

  return null;
};
