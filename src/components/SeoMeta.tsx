import { useEffect } from 'react';
import {
  getCanonicalUrl,
  normalizeMetaDescription,
  SITE_NAME,
  SOCIAL_IMAGE_URL,
} from '../lib/seo';

type SeoMetaProps = {
  title: string;
  description: string;
  path: string;
  structuredData: Record<string, unknown>;
  pageType?: 'website' | 'article';
  robots?: string;
};

type MetaValue = {
  attribute: 'name' | 'property';
  key: string;
  value: string;
};

function updateMeta(metaValue: MetaValue) {
  const selector = `meta[${metaValue.attribute}="${metaValue.key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  const created = !element;

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(metaValue.attribute, metaValue.key);
    document.head.append(element);
  }

  const previousContent = element.content;
  element.content = metaValue.value;

  return () => {
    if (created) element?.remove();
    else if (element) element.content = previousContent;
  };
}

export default function SeoMeta({
  title,
  description,
  path,
  structuredData,
  pageType = 'website',
  robots = 'index,follow,max-image-preview:large',
}: SeoMetaProps) {
  const canonicalUrl = getCanonicalUrl(path);
  const metaDescription = normalizeMetaDescription(description);
  const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const restoreMeta = [
      updateMeta({ attribute: 'name', key: 'description', value: metaDescription }),
      updateMeta({ attribute: 'name', key: 'robots', value: robots }),
      updateMeta({ attribute: 'property', key: 'og:title', value: title }),
      updateMeta({ attribute: 'property', key: 'og:description', value: metaDescription }),
      updateMeta({ attribute: 'property', key: 'og:url', value: canonicalUrl }),
      updateMeta({ attribute: 'property', key: 'og:type', value: pageType }),
      updateMeta({ attribute: 'property', key: 'og:site_name', value: SITE_NAME }),
      updateMeta({ attribute: 'property', key: 'og:image', value: SOCIAL_IMAGE_URL }),
      updateMeta({
        attribute: 'property',
        key: 'og:image:alt',
        value: `${SITE_NAME} — AI, Software Engineering & Industrial Automation`,
      }),
      updateMeta({ attribute: 'name', key: 'twitter:card', value: 'summary_large_image' }),
      updateMeta({ attribute: 'name', key: 'twitter:title', value: title }),
      updateMeta({ attribute: 'name', key: 'twitter:description', value: metaDescription }),
      updateMeta({ attribute: 'name', key: 'twitter:image', value: SOCIAL_IMAGE_URL }),
      updateMeta({
        attribute: 'name',
        key: 'twitter:image:alt',
        value: `${SITE_NAME} — AI, Software Engineering & Industrial Automation`,
      }),
    ];

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const canonicalCreated = !canonical;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    const previousCanonical = canonical.getAttribute('href');
    canonical.href = canonicalUrl;

    let schema = document.head.querySelector<HTMLScriptElement>('#seo-jsonld');
    const schemaCreated = !schema;
    if (!schema) {
      schema = document.createElement('script');
      schema.id = 'seo-jsonld';
      schema.type = 'application/ld+json';
      document.head.append(schema);
    }
    const previousSchema = schema.textContent;
    schema.textContent = structuredDataJson;

    return () => {
      document.title = previousTitle;
      restoreMeta.forEach((restore) => restore());

      if (canonicalCreated) canonical?.remove();
      else if (canonical && previousCanonical !== null) canonical.href = previousCanonical;

      if (schemaCreated) schema?.remove();
      else if (schema) schema.textContent = previousSchema;
    };
  }, [canonicalUrl, metaDescription, pageType, robots, structuredDataJson, title]);

  return null;
}
