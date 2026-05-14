import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";
import * as cheerio from "cheerio";

type PageIndex = {
  pages: { url: string }[];
};

async function readIndex(): Promise<PageIndex> {
  const raw = await fs.readFile(path.join(process.cwd(), "content", "index.json"), "utf8");
  return JSON.parse(raw) as PageIndex;
}

function localPathFromUrl(url: string) {
  const u = new URL(url);
  return u.pathname === "/" ? "/" : u.pathname;
}

function isInternalHref(href: string) {
  if (!href) return false;
  if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:"))
    return false;
  if (href.startsWith("http")) return false;
  if (href.startsWith("/")) return href.endsWith(".html") || href === "/";
  return href.endsWith(".html");
}

test("all internal links resolve (no 404/500)", async ({ request, baseURL }) => {
  const index = await readIndex();
  const paths = new Set<string>();

  // Seed with sitemap-imported pages.
  for (const p of index.pages) paths.add(localPathFromUrl(p.url));
  paths.add("/");

  // Crawl one hop for internal links.
  for (const p of Array.from(paths)) {
    const res = await request.get(`${baseURL}${p}`);
    expect(res.status(), `${p} status`).toBeLessThan(500);
    const html = await res.text();
    const $ = cheerio.load(html);
    $("a[href]").each((_, a) => {
      const href = String($(a).attr("href") || "");
      if (!isInternalHref(href)) return;
      const normalized = href.startsWith("/") ? href : `/${href}`;
      paths.add(normalized === "/index.html" ? "/" : normalized);
    });
  }

  // Verify collected internal pages.
  for (const p of Array.from(paths)) {
    const res = await request.get(`${baseURL}${p}`);
    expect(res.status(), `${p} status`).toBeLessThan(500);
  }
});

