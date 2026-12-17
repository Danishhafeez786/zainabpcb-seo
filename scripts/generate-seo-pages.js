import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { createServer } from "vite";
import businessInfo from "../src/data/businessInfo.js";
import seoMetadata from "../src/data/seoMetadata.js";

const distDirectory = join(process.cwd(), "dist");
const baseHtml = readFileSync(join(distDirectory, "index.html"), "utf8");
const assetManifest = JSON.parse(
  readFileSync(join(distDirectory, ".vite", "manifest.json"), "utf8")
);
const siteUrl = businessInfo.siteUrl;
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: businessInfo.name,
  url: `${siteUrl}/`,
  description:
    "PCB repair training and repair services in Lahore, with online training available.",
  telephone: businessInfo.phoneInternational,
  logo: `${siteUrl}/${assetManifest["src/assets/images/logo.png"].file}`,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 31.4397748,
    longitude: 74.3569402,
  },
  areaServed: [
    { "@type": "City", name: "Lahore" },
    { "@type": "AdministrativeArea", name: "Punjab" },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: businessInfo.streetAddress,
    addressLocality: businessInfo.locality,
    postalCode: businessInfo.postalCode,
    addressCountry: businessInfo.countryCode,
  },
  hasMap: businessInfo.mapUrl,
  sameAs: [
    businessInfo.facebookUrl,
    businessInfo.youtubeUrl,
    businessInfo.googleBusinessProfileUrl,
  ],
};
const schemaMarkup = `<script type="application/ld+json">${JSON.stringify(organizationSchema)}</script>`;

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const createPageHtml = (route, metadata, AppRoutes) => {
  const canonicalUrl = `${siteUrl}${route === "/" ? "/" : `${route}/`}`;
  const headTags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(businessInfo.name)}" />`,
    `<meta property="og:locale" content="en_PK" />`,
    `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`,
    schemaMarkup,
  ].join("\n    ");

  const appMarkup = renderToString(
    createElement(
      StaticRouter,
      { location: route },
      createElement(AppRoutes)
    )
  );
  const renderedMarkup = Object.entries(assetManifest).reduce(
    (markup, [source, asset]) =>
      source.startsWith("src/assets/")
        ? markup.replaceAll(source, asset.file)
        : markup,
    appMarkup
  );

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name=["']description["'][^>]*\/?>/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*\/?>/gi, "")
    .replace(/<meta\s+property=["']og:[^>]*\/?>/gi, "")
    .replace(/<meta\s+name=["']twitter:[^>]*\/?>/gi, "")
    .replace(
      /<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,
      ""
    )
    .replace("</head>", `    ${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${renderedMarkup}</div>`);
};

const viteServer = await createServer({
  configFile: join(process.cwd(), "vite.config.js"),
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { default: AppRoutes } = await viteServer.ssrLoadModule(
    "/src/router/AppRouter.jsx"
  );

  for (const [route, metadata] of Object.entries(seoMetadata)) {
    const outputPath =
      route === "/"
        ? join(distDirectory, "index.html")
        : join(distDirectory, route.slice(1), "index.html");

    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, createPageHtml(route, metadata, AppRoutes));
  }
} finally {
  await viteServer.close();
}
