import { useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import {
  DEFAULT_OG_IMAGE,
  FAQ_JSONLD,
  ORGANIZATION_JSONLD,
  ROUTE_SEO,
  SITE_URL,
} from '../seo/seoConfig';

function upsertMeta(attr, key, content) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id, payload) {
  if (typeof document === 'undefined') return;
  let script = document.getElementById(id);
  if (!payload) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export default function RouteSeo() {
  const { currentPath } = useRouter();

  useEffect(() => {
    const meta = ROUTE_SEO[currentPath] || ROUTE_SEO['/'];
    const canonicalUrl = currentPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${currentPath}`;
    const ogImage = meta.ogImage || DEFAULT_OG_IMAGE;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    if (meta.keywords) upsertMeta('name', 'keywords', meta.keywords);
    upsertMeta('name', 'robots', meta.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1');

    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', 'fr_SN');
    upsertMeta('property', 'og:site_name', 'SERMA BTP · Ingénierie & BIM Sénégal & Afrique');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', ogImage);

    // JSON-LD Organisation + Breadcrumb + FAQ
    upsertJsonLd('serma-org-jsonld', ORGANIZATION_JSONLD);

    const breadcrumbList = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
        ...(currentPath !== '/'
          ? [{ '@type': 'ListItem', position: 2, name: meta.breadcrumb || 'Page', item: canonicalUrl }]
          : []),
      ],
    };
    upsertJsonLd('serma-breadcrumb-jsonld', meta.noindex ? null : breadcrumbList);
    upsertJsonLd('serma-faq-jsonld', currentPath === '/' || currentPath === '/devis' ? FAQ_JSONLD : null);
  }, [currentPath]);

  return null;
}
