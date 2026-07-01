import * as cheerio from "cheerio";

const SITE_ORIGIN = "https://www.wohnmobile-mittelhessen.de";

export function normalizeWeeblyHtml(contentHtml: string) {
  const $ = cheerio.load(`<div id="root">${contentHtml}</div>`);
  const root = $("#root");

  // Convert Weebly slideshow embeds into static, visible galleries.
  root.find("script").each((_, el) => {
    const $script = $(el);
    const js = $script.html() || "";
    if (!js.includes("wSlideshow.render")) return;

    const match = js.match(/images:\s*(\[[\s\S]*?\])\s*\}\)\s*\}/m);
    if (!match) return;
    try {
      // We render slideshows as a React carousel in the page template.
      // Here we only remove the placeholder/script to avoid broken embeds.
      const prev = $script.prevAll('div[id$="-slideshow"]').first();
      if (prev.length) prev.remove();
      const td = $script.closest("td");
      if (td.length) {
        // If this was a 2-col layout, remove the slideshow column entirely.
        td.remove();
      }
      $script.remove();
    } catch {
      // ignore parse errors
    }
  });

  root.find("*").each((_, el) => {
    $(el).removeAttr("style");
    $(el).removeAttr("onclick");
    $(el).removeAttr("onmouseover");
    $(el).removeAttr("onmouseenter");
    $(el).removeAttr("onmouseleave");
  });

  // Drop the most Weebly-specific wrappers to let typography breathe.
  root.find(".wsite-section-wrap, .wsite-section").each((_, el) => {
    const $el = $(el);
    $el.replaceWith($el.contents());
  });

  // Make images responsive and nicer by default.
  root.find("img").each((_, el) => {
    const $img = $(el);
    const src = $img.attr("src");
    if (src && (src.startsWith("/uploads/") || src.startsWith("/files/"))) {
      $img.attr("src", `${SITE_ORIGIN}${src}`);
    }
    $img.removeAttr("width");
    $img.removeAttr("height");
    $img.addClass("wmh-img");
    $img.attr("loading", "lazy");
    $img.attr("decoding", "async");
  });

  // Make root-relative links explicit, keep internal page links as-is.
  root.find("a").each((_, el) => {
    const $a = $(el);
    const href = $a.attr("href");
    if (!href) return;
    if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:"))
      return;

    // Absolute internal -> local path
    if (href.startsWith(SITE_ORIGIN)) {
      try {
        const u = new URL(href);
        if (u.pathname.startsWith("/uploads/") || u.pathname.startsWith("/files/")) {
          $a.attr("href", href);
        } else {
          $a.attr("href", u.pathname === "/" ? "/" : u.pathname);
        }
      } catch {
        // ignore
      }
      return;
    }

    // Assets
    if (href.startsWith("/uploads/") || href.startsWith("/files/")) {
      $a.attr("href", `${SITE_ORIGIN}${href}`);
      return;
    }

    // Internal .html links -> root-based so they work from any path
    if (!href.startsWith("/") && href.toLowerCase().endsWith(".html")) {
      $a.attr("href", `/${href}`);
      return;
    }
  });

  // Make Weebly form buttons actually submit without their JS.
  root.find("form").each((_, form) => {
    const $form = $(form);
    $form.find("a.wsite-button").each((_, btn) => {
      const $btn = $(btn);
      const inner = $btn.find(".wsite-button-inner").text().trim() || "Senden";
      $btn.replaceWith(
        `<button type="submit" class="wmh-submit"><span>${inner}</span></button>`
      );
    });
  });

  root.find("table").addClass("wmh-table");
  root.find("a").addClass("wmh-link");

  return root.html() ?? "";
}
