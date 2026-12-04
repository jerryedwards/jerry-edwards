import { site, siteTitle } from "./config.js";

export const seoIds = {
  description: "seo-description",
  canonical: "seo-canonical",
  ogTitle: "seo-og-title",
  ogDescription: "seo-og-description",
  ogUrl: "seo-og-url",
  ogType: "seo-og-type",
  ogSiteName: "seo-og-site-name",
  ogLocale: "seo-og-locale",
  ogImage: "seo-og-image",
  twitterCard: "seo-twitter-card",
  twitterTitle: "seo-twitter-title",
  twitterDescription: "seo-twitter-description",
  twitterImage: "seo-twitter-image",
  jsonld: "seo-jsonld",
};

const address = {
  "@type": "PostalAddress",
  addressLocality: "Vancouver",
  addressRegion: "BC",
  addressCountry: "CA",
};

export const routes = [
  {
    path: "/",
    title: siteTitle,
    description:
      "Jerry Edwards is an independent consultant in Vancouver who helps small businesses maintain and update their websites.",
  },
  {
    path: "/about",
    title: `About — ${site.name}`,
    description:
      "Jerry Edwards is a web consultant in Vancouver, BC. He has been building and fixing software since 2017 and works directly with small businesses.",
  },
  {
    path: "/contact",
    title: `Contact — ${site.name}`,
    description:
      "Email Jerry Edwards about a website fix, update, or a small new site. He works alone and replies to every message.",
  },
];

export function resolveSiteUrl(env) {
  const configured = env.VITE_SITE_URL?.trim().replace(/\/$/, "");
  if (configured) return configured;
  const productionHost = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) return `https://${productionHost}`;
  return "";
}

export function pageUrl(siteUrl, path) {
  const origin = siteUrl.replace(/\/$/, "");
  return path === "/" ? `${origin}/` : `${origin}${path}`;
}

function portraitUrl(siteUrl) {
  return `${siteUrl.replace(/\/$/, "")}/jerry-edwards.jpg`;
}

function person(siteUrl) {
  const about = routes.find((route) => route.path === "/about");
  return {
    "@type": "Person",
    name: site.name,
    jobTitle: site.tagline,
    description: about.description,
    email: site.email,
    url: pageUrl(siteUrl, "/about"),
    image: portraitUrl(siteUrl),
    address,
    sameAs: [site.linkedin],
  };
}

function jsonLd(route, siteUrl, url) {
  if (route.path === "/") {
    return {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: site.name,
      description: route.description,
      url,
      image: portraitUrl(siteUrl),
      email: site.email,
      areaServed: "Vancouver, BC",
      address,
      sameAs: [site.linkedin],
    };
  }

  if (route.path === "/about") {
    return {
      "@context": "https://schema.org",
      ...person(siteUrl),
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: route.title,
    description: route.description,
    url,
    mainEntity: person(siteUrl),
  };
}

export function getPageMeta(path, siteUrl) {
  const route = routes.find((entry) => entry.path === path);
  if (!route) throw new Error(`No SEO metadata for ${path}`);
  const url = pageUrl(siteUrl, path);
  return {
    path,
    title: route.title,
    description: route.description,
    url,
    image: portraitUrl(siteUrl),
    jsonLd: jsonLd(route, siteUrl, url),
  };
}

function escapeText(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(value) {
  return escapeText(value).replaceAll('"', "&quot;");
}

export function renderSeoBlock(meta) {
  const titleText = escapeText(meta.title);
  const titleAttr = escapeAttr(meta.title);
  const description = escapeAttr(meta.description);
  const url = escapeAttr(meta.url);
  const image = escapeAttr(meta.image);
  const siteName = escapeAttr(site.name);
  const json = JSON.stringify(meta.jsonLd).replaceAll("<", "\\u003c");

  return `<!-- seo:start -->
    <title>${titleText}</title>
    <meta id="${seoIds.description}" name="description" content="${description}" />
    <link id="${seoIds.canonical}" rel="canonical" href="${url}" />
    <meta id="${seoIds.ogTitle}" property="og:title" content="${titleAttr}" />
    <meta id="${seoIds.ogDescription}" property="og:description" content="${description}" />
    <meta id="${seoIds.ogUrl}" property="og:url" content="${url}" />
    <meta id="${seoIds.ogType}" property="og:type" content="website" />
    <meta id="${seoIds.ogSiteName}" property="og:site_name" content="${siteName}" />
    <meta id="${seoIds.ogLocale}" property="og:locale" content="en_CA" />
    <meta id="${seoIds.ogImage}" property="og:image" content="${image}" />
    <meta id="${seoIds.twitterCard}" name="twitter:card" content="summary" />
    <meta id="${seoIds.twitterTitle}" name="twitter:title" content="${titleAttr}" />
    <meta id="${seoIds.twitterDescription}" name="twitter:description" content="${description}" />
    <meta id="${seoIds.twitterImage}" name="twitter:image" content="${image}" />
    <script id="${seoIds.jsonld}" type="application/ld+json">${json}</script>
    <!-- seo:end -->`;
}
