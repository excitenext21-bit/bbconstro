import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://bnbconstro.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/services-banner.jpg`;

interface RouteMeta {
  title: string;
  description: string;
  ogImage?: string;
  breadcrumbName?: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'B&B Constro HVAC Solutions Pune | 24/7 Emergency Repair & Commercial HVAC',
    description:
      'Leading HVAC engineering, commercial VRV/VRF installation, central chillers, cleanroom AHU, AMC, and 24/7 emergency repair services in Pune by B&B Constro Private Limited.',
    ogImage: `${SITE_URL}/assets/services-banner.jpg`,
  },
  '/about': {
    title: 'About B&B Constro | Premier Commercial HVAC Contractor in Pune',
    description:
      'Founded by Mr. Pravin Bakshi, B&B Constro Private Limited delivers turnkey commercial VRV/VRF, industrial chillers, and precision climate engineering across Pune & Maharashtra.',
    ogImage: `${SITE_URL}/assets/about-us-banner.png`,
    breadcrumbName: 'About Us',
  },
  '/about/why-choose-us': {
    title: 'Why Choose B&B Constro | 60-Min Emergency SLA & Lokring HVAC Pune',
    description:
      'Discover why 100+ Pune enterprises choose B&B Constro: 60-minute emergency breakdown SLA, braze-free Lokring piping, up to 20% energy savings, and Daikin-certified execution.',
    ogImage: `${SITE_URL}/assets/why-choose-us-banner.jpg`,
    breadcrumbName: 'Why Choose Us',
  },
  '/about/leadership': {
    title: 'Leadership — Pravin Bakshi | Founder & Director, B&B Constro Pune',
    description:
      'Meet Mr. Pravin Bakshi, Founder & Director of B&B Constro Pvt. Ltd., bringing 17+ years of HVAC engineering excellence across 250+ commercial and industrial installations.',
    ogImage: `${SITE_URL}/director-pravin-bakshi.jpg`,
    breadcrumbName: 'Leadership',
  },
  '/services': {
    title: 'HVAC Services & Capabilities Pune | VRV/VRF, Chillers, Cleanroom & 24/7 Repair',
    description:
      'End-to-end commercial HVAC services in Pune: Daikin VRV/VRF systems, central chiller plants, ISO Class 5-8 cleanroom AHUs, basement jet fan ventilation, and 24/7 breakdown SLA.',
    ogImage: `${SITE_URL}/assets/services-banner.jpg`,
    breadcrumbName: 'Capabilities & Services',
  },
  '/projects': {
    title: 'HVAC Projects & Case Studies Pune | Magarpatta, MIT WPU, D Y Patil, Alfa Laval',
    description:
      'Explore 250+ delivered HVAC projects in Pune including Magarpatta SEZ, Vulcan Technologies, Catensys, Alfa Laval, D Y Patil Hospital & Akurdi, MIT WPU, MIT ADT, Dhone Mobility, and Gold Gym.',
    ogImage: `${SITE_URL}/assets/projects-banner.jpg`,
    breadcrumbName: 'Success Stories & Projects',
  },
  '/amc': {
    title: 'HVAC Annual Maintenance Contracts (AMC) in Pune | Comprehensive & Preventive Plans',
    description:
      'Structured 3-visit HVAC AMC plans in Pune (Comprehensive, Semi-Comprehensive & Preventive Labour) reducing electricity draw by up to 20% with priority 60-min emergency dispatch.',
    ogImage: `${SITE_URL}/assets/amc-banner.jpg`,
    breadcrumbName: 'AMC Plans',
  },
  '/clients': {
    title: 'Our Clients | 100+ Corporate, Healthcare & Industrial HVAC Partners in Pune',
    description:
      'Trusted by TCS, Bajaj Finserv, Magarpatta City, Symbiosis, Hyundai, Schindler, and 100+ commercial towers, hospitals, universities, and manufacturing plants across Maharashtra.',
    ogImage: `${SITE_URL}/assets/clients-banner.jpg`,
    breadcrumbName: 'Our Clients',
  },
  '/faqs': {
    title: 'HVAC FAQs Pune | Emergency SLA, VRV vs Chillers, Lokring Piping & AMC',
    description:
      'Answers to common commercial HVAC questions in Pune: 60-minute emergency repair SLA, braze-free Lokring jointing, VRV/VRF vs central chillers, AMC coverage, and energy audits.',
    ogImage: `${SITE_URL}/assets/faqs-banner.jpg`,
    breadcrumbName: 'FAQs',
  },
  '/contact': {
    title: 'Contact B&B Constro Pune | 24/7 HVAC Hotline +91 772000 7392',
    description:
      'Contact B&B Constro Pvt. Ltd. at VIIT Hostel Chowk, Bibewadi Kondwa, Pune 411037. Call +91 772000 7392 or email sales@bnbconstro.com for HVAC quotes, AMC, and 24/7 repairs.',
    ogImage: `${SITE_URL}/assets/contact-banner.jpg`,
    breadcrumbName: 'Contact Us',
  },
  '/statutory': {
    title: 'Statutory Compliance & Corporate Credentials | B&B Constro Private Limited',
    description:
      'Official GSTIN, PAN, PF, ESIC, and corporate registration credentials of B&B Constro Private Limited, Pune.',
    ogImage: `${SITE_URL}/assets/statutory-banner.jpg`,
    breadcrumbName: 'Statutory Compliance',
  },
  '/privacy': {
    title: 'Privacy Policy | B&B Constro Private Limited',
    description:
      'Privacy policy governing service bookings, emergency dispatch requests, and commercial HVAC inquiries submitted to B&B Constro Private Limited.',
    breadcrumbName: 'Privacy Policy',
  },
  '/terms': {
    title: 'Terms & Conditions | B&B Constro Private Limited',
    description:
      'Terms of service, 60-90 minute emergency breakdown SLA conditions, and Annual Maintenance Contract protocols for B&B Constro Private Limited.',
    breadcrumbName: 'Terms & Conditions',
  },
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How fast is your 24/7 emergency HVAC breakdown response in Pune?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For clients in our primary Pune service corridors—including Hinjewadi IT Park, Magarpatta City, Kharadi EON Free Zone, Baner, PCMC, and Senapati Bapat Road—our rapid-response engineering teams guarantee on-site arrival within 60 minutes, 24/7/365.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is braze-free Lokring piping and why is it critical for commercial buildings?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Lokring is a patented aerospace-grade mechanical cold-welding technique that eliminates open flames, hot-work permits, and internal copper oxidation during refrigerant pipe jointing. It is ideal for occupied hospitals, active IT parks, pharma cleanrooms, and high-rise retrofits.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between VRV/VRF systems and central chillers for large buildings?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'VRV/VRF systems modulate compressor speed and refrigerant flow to match individual zone demands with high partial-load efficiency, ideal for multi-tenant offices and luxury residences. Central water-cooled screw chillers offer superior bulk efficiency and lower lifecycle cost for continuous base-load facilities exceeding 300+ TR.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is covered under B&B Constro Comprehensive vs. Preventive AMC contracts?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Comprehensive AMC covers 100% of spare parts (compressors, inverter PCBs, fan motors, sensors), unlimited breakdown calls, priority emergency dispatch, and scheduled preventive dry/wet chemical services. Preventive AMC covers scheduled maintenance and tune-ups with replacement parts billed at preferential OEM rates.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you service and maintain HVAC installations executed by other contractors or OEMs?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our team of 75+ full-time certified technicians regularly service, overhaul, retrofit, and audit existing installations from Daikin, Blue Star, Carrier, Mitsubishi Electric, and Trane, regardless of the original installing vendor.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can an HVAC thermal and energy audit reduce our facility power expenses?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'HVAC typically accounts for 45% to 65% of commercial electricity bills in Pune. Our comprehensive energy audits assess kW/TR efficiency, CFM airflow balancing, duct static pressure losses, and condenser fouling to implement optimization retrofits yielding 15% to 28% measured power savings.',
      },
    },
  ],
};

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertJsonLd(id: string, data: object | null) {
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function RouteSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = ROUTE_META[cleanPath] || ROUTE_META['/'];
    const canonicalUrl = cleanPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`;
    const ogImage = meta.ogImage || DEFAULT_OG_IMAGE;

    document.title = meta.title;

    upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    upsertMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // BreadcrumbList structured data for inner pages
    if (cleanPath !== '/' && meta.breadcrumbName) {
      const items: Array<{ '@type': string; position: number; name: string; item: string }> = [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      ];
      if (cleanPath.startsWith('/about/')) {
        items.push({ '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_URL}/about` });
        items.push({ '@type': 'ListItem', position: 3, name: meta.breadcrumbName, item: canonicalUrl });
      } else {
        items.push({ '@type': 'ListItem', position: 2, name: meta.breadcrumbName, item: canonicalUrl });
      }
      upsertJsonLd('dynamic-breadcrumb-jsonld', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items,
      });
    } else {
      upsertJsonLd('dynamic-breadcrumb-jsonld', null);
    }

    // FAQPage structured data on Home and /faqs
    if (cleanPath === '/' || cleanPath === '/faqs') {
      upsertJsonLd('dynamic-faq-jsonld', FAQ_SCHEMA);
    } else {
      upsertJsonLd('dynamic-faq-jsonld', null);
    }
  }, [pathname]);

  return null;
}
