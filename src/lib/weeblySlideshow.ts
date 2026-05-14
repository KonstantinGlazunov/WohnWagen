const SITE_ORIGIN = "https://www.wohnmobile-mittelhessen.de";

function toUploadUrl(url: string) {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  if (url.startsWith("/uploads/")) return `${SITE_ORIGIN}${url}`;
  return `${SITE_ORIGIN}/uploads/${url.replace(/^\/+/, "")}`;
}

export function extractWeeblySlideshowImages(contentHtml: string): string[] {
  const scripts = contentHtml.match(/<script[^>]*>[\s\S]*?<\/script>/gi) || [];
  const urls: string[] = [];

  for (const s of scripts) {
    if (!s.includes("wSlideshow.render")) continue;
    const m = s.match(/images:\s*(\[[\s\S]*?\])\s*\}\)\s*\}/m);
    if (!m) continue;
    try {
      const imagesRaw = JSON.parse(m[1]) as Array<{ url?: string }>;
      for (const img of imagesRaw) {
        const u = toUploadUrl(String(img?.url || ""));
        if (u) urls.push(u);
      }
    } catch {
      // ignore
    }
  }

  return [...new Set(urls)];
}

