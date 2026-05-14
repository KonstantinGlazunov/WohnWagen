import fs from "node:fs/promises";
import path from "node:path";

export type PageIndex = {
  siteOrigin: string;
  sitemap: string;
  importedAt: string;
  navigation?: { title: string; url: string; target?: string; children?: any[] }[];
  pages: { slug: string; url: string; title: string; description?: string }[];
};

export type ImportedPage = {
  slug: string;
  url: string;
  title: string;
  description?: string;
  importedAt: string;
  contentHtml: string;
  images: string[];
};

export async function readIndex(): Promise<PageIndex | null> {
  try {
    const raw = await fs.readFile(
      path.join(process.cwd(), "content", "index.json"),
      "utf8"
    );
    return JSON.parse(raw) as PageIndex;
  } catch {
    return null;
  }
}

export async function readPage(slug: string): Promise<ImportedPage | null> {
  try {
    const raw = await fs.readFile(
      path.join(process.cwd(), "content", "pages", `${slug}.json`),
      "utf8"
    );
    return JSON.parse(raw) as ImportedPage;
  } catch {
    return null;
  }
}
