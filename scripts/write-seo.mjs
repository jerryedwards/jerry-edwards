import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";
import {
  getPageMeta,
  renderSeoBlock,
  resolveSiteUrl,
  routes,
} from "../src/seo.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const fileEnv = loadEnv("production", root, "");
const siteUrl = resolveSiteUrl({ ...fileEnv, ...process.env });

if (!siteUrl) {
  console.error(
    "Missing site URL. Set VITE_SITE_URL, or build on Vercel so VERCEL_PROJECT_PRODUCTION_URL is set.",
  );
  process.exit(1);
}

const indexPath = path.join(dist, "index.html");
const html = await readFile(indexPath, "utf8");
const seoBlock = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;

if (!seoBlock.test(html)) {
  console.error("dist/index.html is missing the <!-- seo:start --> block.");
  process.exit(1);
}

for (const route of routes) {
  const meta = getPageMeta(route.path, siteUrl);
  const pageHtml = html.replace(seoBlock, renderSeoBlock(meta));
  const directory =
    route.path === "/" ? dist : path.join(dist, route.path.slice(1));
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), pageHtml);
}

const lastmod = new Date().toISOString().slice(0, 10);
const urls = routes
  .map((route) => {
    const loc = getPageMeta(route.path, siteUrl).url;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  })
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

await writeFile(path.join(dist, "sitemap.xml"), sitemap);

const robots =
  process.env.VERCEL_ENV === "preview"
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

await writeFile(path.join(dist, "robots.txt"), robots);
