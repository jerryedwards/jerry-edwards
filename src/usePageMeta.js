import { useEffect } from "react";
import { site } from "./config.js";
import { getPageMeta, seoIds } from "./seo.js";

function setContent(id, content) {
  const element = document.getElementById(id);
  if (element) element.setAttribute("content", content);
}

export function usePageMeta(path) {
  useEffect(() => {
    const configured = import.meta.env.VITE_SITE_URL;
    const siteUrl = configured || window.location.origin;
    const meta = getPageMeta(path, siteUrl);

    document.title = meta.title;
    setContent(seoIds.description, meta.description);

    const canonical = document.getElementById(seoIds.canonical);
    if (canonical) canonical.setAttribute("href", meta.url);

    setContent(seoIds.ogTitle, meta.title);
    setContent(seoIds.ogDescription, meta.description);
    setContent(seoIds.ogUrl, meta.url);
    setContent(seoIds.ogType, "website");
    setContent(seoIds.ogSiteName, site.name);
    setContent(seoIds.ogLocale, "en_CA");
    setContent(seoIds.ogImage, meta.image);
    setContent(seoIds.twitterCard, "summary");
    setContent(seoIds.twitterTitle, meta.title);
    setContent(seoIds.twitterDescription, meta.description);
    setContent(seoIds.twitterImage, meta.image);

    const jsonLd = document.getElementById(seoIds.jsonld);
    if (jsonLd) jsonLd.textContent = JSON.stringify(meta.jsonLd);
  }, [path]);
}
