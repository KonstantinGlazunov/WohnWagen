import * as cheerio from "cheerio";

const SITE_ORIGIN = "https://www.wohnmobile-mittelhessen.de";

export type WohnmobileCatalogItem = {
  href: string;
  title: string;
  image: string;
  images: string[];
  grossWeightKg: number | null;
  personsMax: number | null;
  licenseCategory: "B" | "C1" | "C" | "Nicht angegeben";
};

function toAbsoluteUrl(url: string) {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${SITE_ORIGIN}${url}`;
  return `${SITE_ORIGIN}/${url}`;
}

function extractPersonsMax(text: string) {
  const match = text.match(/bis\s+zu\s+(\d+)\s+schlafpl[aä]tzen?/i);
  if (!match) return null;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function extractGrossWeightKg(text: string) {
  const kgMatch = text.match(
    /(zul[aä]ssige(?:s|n)?\s+gesamt(?:masse|gewicht)|max\.\s*zul[aä]ssige\s+achslast|gesamtgewicht)[^0-9]{0,40}(\d{3,4})\s*kg/i
  );
  if (kgMatch) {
    const parsed = Number.parseInt(kgMatch[2], 10);
    return Number.isFinite(parsed) ? parsed : null;
  }

  const tonMatch = text.match(
    /(zul[aä]ssige(?:s|n)?\s+gesamt(?:masse|gewicht)|gesamtgewicht)[^0-9]{0,40}(\d(?:[.,]\d)?)\s*t/i
  );
  if (tonMatch) {
    const tons = Number.parseFloat(tonMatch[2].replace(",", "."));
    if (Number.isFinite(tons)) return Math.round(tons * 1000);
  }
  return null;
}

function licenseFromGrossWeight(grossWeightKg: number | null) {
  if (!grossWeightKg) return "Nicht angegeben" as const;
  if (grossWeightKg <= 3500) return "B" as const;
  if (grossWeightKg <= 7500) return "C1" as const;
  return "C" as const;
}

function cleanTitle(raw: string) {
  return raw.replace(/\s+/g, " ").trim();
}

export function buildWohnmobileCatalog(contentHtml: string): WohnmobileCatalogItem[] {
  const $ = cheerio.load(`<div id="root">${contentHtml}</div>`);
  const root = $("#root");
  const map = new Map<string, WohnmobileCatalogItem>();

  root.find('a[href$=".html"]').each((_, link) => {
    const $link = $(link);
    const href = $link.attr("href");
    if (!href) return;

    const normalizedHref = href.startsWith("/") ? href : `/${href}`;
    const imageSrc = $link.find("img").first().attr("src");
    if (!imageSrc) return;

    const container = $link.closest(".group-box-content");
    const cardText = container.text().replace(/\s+/g, " ").trim();
    const titleFromHeading = container.find("h2 strong, h2 font").first().text();
    const title = cleanTitle(titleFromHeading || $link.attr("title") || normalizedHref);
    if (!title || title.length < 3) return;
    const grossWeightKg = extractGrossWeightKg(cardText);

    map.set(normalizedHref, {
      href: normalizedHref,
      title,
      image: toAbsoluteUrl(imageSrc),
      images: [toAbsoluteUrl(imageSrc)],
      grossWeightKg,
      personsMax: extractPersonsMax(cardText),
      licenseCategory: licenseFromGrossWeight(grossWeightKg)
    });
  });

  return [...map.values()];
}
