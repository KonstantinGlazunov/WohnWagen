import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { XMLParser } from "fast-xml-parser";
import * as cheerio from "cheerio";

type ImportedPage = {
  slug: string;
  url: string;
  title: string;
  description?: string;
  importedAt: string;
  contentHtml: string;
  images: string[];
};

const SITE_ORIGIN = "https://www.wohnmobile-mittelhessen.de";
const SITEMAP_URL = `${SITE_ORIGIN}/sitemap.xml`;

type NavItem = {
  title: string;
  url: string;
  target?: string;
  nonclickable?: boolean;
  children?: NavItem[];
};

function slugFromUrl(url: string) {
  const u = new URL(url);
  const pathname = u.pathname.replace(/\/+$/, "");
  const last = pathname.split("/").filter(Boolean).pop() ?? "index";
  return last.replace(/[^a-z0-9._-]+/gi, "-").toLowerCase();
}

function uniq<T>(items: T[]) {
  return [...new Set(items)];
}

async function fetchText(url: string) {
  const res = await fetch(url, {
    headers: {
      "user-agent": "WohnmobileMittelhessenImporter/1.0 (+local rebuild)"
    }
  });
  if (!res.ok) throw new Error(`Fetch failed ${res.status} for ${url}`);
  return await res.text();
}

function decodeHtmlEntities(input: string) {
  // Use cheerio's entity decoding without pulling extra deps.
  const $ = cheerio.load(`<span>${input}</span>`);
  return $("span").text();
}

function extractNavigation(html: string): NavItem[] | null {
  const start = html.indexOf('[{"id":"');
  if (start < 0) return null;
  const end = html.indexOf("}],", start);
  if (end < 0) return null;
  const raw = html.slice(start, end + 2);
  try {
    const parsed = JSON.parse(raw) as Array<any>;
    const toItem = (x: any): NavItem => ({
      title: decodeHtmlEntities(String(x?.title ?? "")),
      url: String(x?.url ?? ""),
      target: x?.target ? String(x.target) : undefined,
      nonclickable: Boolean(x?.nonclickable),
      children: Array.isArray(x?.children) ? x.children.map(toItem) : undefined
    });
    return parsed.map(toItem).filter((i) => i.title && i.url);
  } catch {
    return null;
  }
}

function extractPage(html: string): {
  title: string;
  description?: string;
  contentHtml: string;
  images: string[];
} {
  const $ = cheerio.load(html);
  const title = ($("title").first().text() || "").trim();
  const description =
    $('meta[name="description"]').attr("content")?.trim() ||
    $('meta[property="og:description"]').attr("content")?.trim() ||
    undefined;

  const content =
    $("#wsite-content").first().length > 0
      ? $("#wsite-content").first()
      : $("main").first().length > 0
        ? $("main").first()
        : $("body").first();

  // Keep inner HTML only; we re-wrap in our own layout.
  const contentHtml = (content.html() ?? "").trim();

  const images = uniq(
    content
      .find("img")
      .map((_, el) => $(el).attr("src") || "")
      .get()
      .filter(Boolean)
      .map((src) => {
        try {
          return new URL(src, SITE_ORIGIN).toString();
        } catch {
          return "";
        }
      })
      .filter(Boolean)
  );

  return { title, description, contentHtml, images };
}

async function main() {
  const parser = new XMLParser({ ignoreAttributes: false });
  const xml = await fetchText(SITEMAP_URL);
  const parsed = parser.parse(xml) as any;
  const urls = (parsed?.urlset?.url ?? [])
    .map((u: any) => u.loc)
    .filter((u: unknown): u is string => typeof u === "string");

  const outDir = path.join(process.cwd(), "content", "pages");
  await mkdir(outDir, { recursive: true });

  const importedAt = new Date().toISOString();

  const results: ImportedPage[] = [];
  let navigation: NavItem[] | null = null;
  for (const url of urls) {
    const slug = slugFromUrl(url);
    const html = await fetchText(url);
    if (!navigation && url === `${SITE_ORIGIN}/index.html`) {
      navigation = extractNavigation(html);
    }
    const { title, description, contentHtml, images } = extractPage(html);
    const page: ImportedPage = {
      slug,
      url,
      title,
      description,
      importedAt,
      contentHtml,
      images
    };
    await writeFile(
      path.join(outDir, `${slug}.json`),
      JSON.stringify(page, null, 2),
      "utf8"
    );
    results.push(page);
    process.stdout.write(`Imported ${url} -> ${slug}\n`);
  }

  await writeFile(
    path.join(process.cwd(), "content", "index.json"),
    JSON.stringify(
      {
        siteOrigin: SITE_ORIGIN,
        sitemap: SITEMAP_URL,
        importedAt,
        navigation: navigation ?? undefined,
        pages: results.map((p) => ({
          slug: p.slug,
          url: p.url,
          title: p.title,
          description: p.description
        }))
      },
      null,
      2
    ),
    "utf8"
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
