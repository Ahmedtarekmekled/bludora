import { mkdir, writeFile } from "node:fs/promises";
import { publicRoutes, site } from "../dist-ssr/entry-server.js";

const today = new Date().toISOString().slice(0, 10);
const entries = publicRoutes.map(route =>
  `  <url><loc>${site.url}${route}</loc><lastmod>${today}</lastmod></url>`
);
const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, "</urlset>", ""].join("\n");
await mkdir("dist", { recursive: true });
await Promise.all(["public", "dist"].map(folder => writeFile(`${folder}/sitemap.xml`, sitemap)));
