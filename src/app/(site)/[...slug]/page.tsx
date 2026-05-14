import { notFound, redirect } from "next/navigation";
import { readIndex, readPage } from "@/lib/content";
import { normalizeWeeblyHtml } from "@/lib/normalizeWeeblyHtml";
import { Button } from "@/components/Button";
import { extractWeeblySlideshowImages } from "@/lib/weeblySlideshow";
import { WeeblyCarousel } from "@/components/WeeblyCarousel";
import { buildWohnmobileCatalog } from "@/lib/wohnmobileCatalog";
import { WohnmobileFilter } from "@/components/WohnmobileFilter";
import { RentRequestDialog } from "@/components/RentRequestDialog";
import fs from "node:fs/promises";
import path from "node:path";

function firstImageFromHtml(contentHtml: string) {
  const scriptStripped = contentHtml.replace(/<script[\s\S]*?<\/script>/gi, "");
  const match = scriptStripped.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (!match?.[1]) return "";
  const src = match[1];
  if (src.startsWith("http")) return src;
  if (src.startsWith("/")) return `https://www.wohnmobile-mittelhessen.de${src}`;
  return `https://www.wohnmobile-mittelhessen.de/${src}`;
}

function toSlug(segments: string[]) {
  if (segments.length === 0) return "index.html";
  const joined = segments.join("/");
  return joined.endsWith(".html") ? joined : `${joined}.html`;
}

export async function generateStaticParams() {
  const pagesDir = path.join(process.cwd(), "content", "pages");
  const entries = await fs.readdir(pagesDir);
  return entries
    .filter((name) => name.endsWith(".json"))
    .map((name) => name.replace(/\.json$/, ""))
    .filter((slug) => slug !== "index.html")
    .map((slug) => ({ slug: slug.split("/") }));
}

export default async function LiveCompatPage({
  params
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const derived = toSlug(slug ?? []);

  // Prefer canonical /pages/* during development; keep a compat path for SEO mapping later.
  if (!(slug ?? []).includes("pages")) {
    // If the request is exactly /index.html, redirect to /
    if (derived === "index.html") redirect("/");
  }

  const page = await readPage(derived);
  if (!page) notFound();
  const slideshowImages = extractWeeblySlideshowImages(page.contentHtml);
  const isWohnmobilePage = derived === "wohnmobile.html";
  const isWohnwagenPage = derived === "wohnwagen.html";
  const isProductPage =
    derived.endsWith(".html") &&
    !["index.html", "kontakt.html", "kontakt1.html", "wohnmobile.html", "wohnwagen.html", "ratgeber.html", "impressumdatenschutz.html", "uumlber-uns.html"].includes(derived);
  const wohnmobileCatalog = isWohnmobilePage ? buildWohnmobileCatalog(page.contentHtml) : [];

  if (isWohnwagenPage) {
    const index = await readIndex();
    const targets = [
      "knaus-sport-500-qdk-e-power.html",
      "knaus-suumldwind-650-fsk-60.html"
    ];
    for (const slug of targets) {
      const detail = await readPage(slug);
      if (!detail) continue;
      const title = detail.title.replace(" - DAS PASSENDE WOHNMOBIL", "").trim();
      const slideshow = extractWeeblySlideshowImages(detail.contentHtml);
      const fallbackImage = firstImageFromHtml(detail.contentHtml);
      const leadImage = detail.images[0] || slideshow[0] || fallbackImage || "";
      const allImages = [...new Set([...detail.images, ...slideshow, fallbackImage].filter(Boolean))];
      wohnmobileCatalog.push({
        href: `/${slug}`,
        title,
        image: leadImage,
        images: allImages.slice(0, 8),
        grossWeightKg:
          Number(
            (detail.contentHtml.match(
              /(zul[aä]ssige(?:s|n)?\s+gesamt(?:masse|gewicht)|max\.\s*zul[aä]ssige\s+achslast)[^0-9]{0,40}(\d{3,4})\s*kg/i
            ) || [])[2]
          ) || null,
        personsMax:
          Number((detail.contentHtml.match(/bis zu\s+(\d+)\s+personen/i) || [])[1]) || null,
        licenseCategory: "Nicht angegeben"
      });
    }
    if (!wohnmobileCatalog.length && index) {
      for (const p of index.pages.filter((p) => p.slug.includes("knaus-"))) {
        wohnmobileCatalog.push({
          href: `/${p.slug}`,
          title: p.title.replace(" - DAS PASSENDE WOHNMOBIL", "").trim(),
          image: "",
          images: [],
          grossWeightKg: null,
          personsMax: Number((p.description?.match(/bis zu\s+(\d+)\s+schlafpl/i) || [])[1]) || null,
          licenseCategory: "Nicht angegeben"
        });
      }
    }
  }

  for (const item of wohnmobileCatalog) {
    if (!item.grossWeightKg) continue;
    if (item.grossWeightKg <= 3500) item.licenseCategory = "B";
    else if (item.grossWeightKg <= 7500) item.licenseCategory = "C1";
    else item.licenseCategory = "C";
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-14 md:py-16">
      <div className="grid gap-10 md:grid-cols-[1fr_320px] md:items-start">
        <div>
          <div className="text-xs uppercase tracking-wide text-white/50">Wohnmobil-Vermietung</div>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            {page.title || derived}
          </h1>
          {page.description ? (
            <p className="mt-3 max-w-3xl text-pretty text-white/70">
              {page.description}
            </p>
          ) : null}

          {slideshowImages.length ? (
            <WeeblyCarousel images={slideshowImages} />
          ) : null}

          {(isWohnmobilePage || isWohnwagenPage) && wohnmobileCatalog.length ? (
            <WohnmobileFilter items={wohnmobileCatalog} />
          ) : null}

          <div className="prose prose-invert mt-10 max-w-none prose-headings:tracking-tight prose-a:text-white">
            <div
              className="wmh-content"
              dangerouslySetInnerHTML={{
                __html: normalizeWeeblyHtml(page.contentHtml)
              }}
            />
          </div>
        </div>

        <aside className="md:sticky md:top-24">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-semibold tracking-tight">
              Verfügbarkeit anfragen
            </div>
            <p className="mt-2 text-sm text-white/70">
              Nenne Zeitraum & Wunschfahrzeug — wir melden uns kurzfristig zurück.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <Button href="/kontakt.html">Anfrage senden</Button>
              {isProductPage || isWohnwagenPage ? (
                <RentRequestDialog vehicleName={page.title || derived} />
              ) : !isWohnmobilePage ? (
                <Button variant="secondary" href="/wohnmobile.html">
                  Wohnmobile ansehen
                </Button>
              ) : null}
            </div>

          </div>

          <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-xs uppercase tracking-wide text-white/50">
              Quick links
            </div>
            <div className="mt-3 grid gap-2 text-sm">
              <a className="text-white/70 hover:text-white" href="/ratgeber.html">
                Ratgeber
              </a>
              <a className="text-white/70 hover:text-white" href="/wohnwagen.html">
                Wohnwagen
              </a>
              <a
                className="text-white/70 hover:text-white"
                href="/impressumdatenschutz.html"
              >
                Impressum & Datenschutz
              </a>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
