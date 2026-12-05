import type { Metadata } from 'next';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://apcpa.us';
export const SITE_NAME = 'Abhishek Patel, CPA, PLLC';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#founder`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const DEFAULT_OG_IMAGE = {
  url: '/assets/images/hero-nature.jpg',
  width: 1376,
  height: 768,
  alt: 'Big Bend National Park Santa Elena Canyon and Rio Grande River, Texas — Abhishek Patel, CPA, PLLC',
};

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogType?: 'website' | 'profile';
  image?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogTitle,
  ogDescription,
  ogType = 'website',
  image = DEFAULT_OG_IMAGE,
}: PageMetadataInput): Metadata {
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: ogType,
      locale: 'en_US',
      url: path,
      siteName: SITE_NAME,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [image.url],
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${items[items.length - 1]?.path ?? '/'}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildFaqJsonLd(path: string, faqs: FaqEntry[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${path === '/' ? '' : path}/#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
