import { describe, expect, it } from "vitest";
import { normalizeWeeblyHtml } from "./normalizeWeeblyHtml";

describe("normalizeWeeblyHtml", () => {
  it("removes inline styles and adds image class", () => {
    const out = normalizeWeeblyHtml(
      `<div class="wsite-section-wrap"><p style="color:red">Hi</p><img src="/x.jpg" style="width:10px" /></div>`
    );
    expect(out).not.toContain("style=");
    expect(out).not.toContain("wsite-section-wrap");
    expect(out).toContain("wmh-img");
    expect(out).toContain('loading="lazy"');
  });

  it("rewrites internal .html links to root-based and makes weebly submit buttons real", () => {
    const out = normalizeWeeblyHtml(
      `<a href="kontakt1.html">Kontakt</a>
       <form><a class="wsite-button"><span class="wsite-button-inner">Submit</span></a></form>`
    );
    expect(out).toContain('href="/kontakt1.html"');
    expect(out).toContain('type="submit"');
  });

  it("keeps uploads links absolute when they come from absolute internal URLs", () => {
    const out = normalizeWeeblyHtml(
      `<a href="https://www.wohnmobile-mittelhessen.de/uploads/x/y.jpg">img</a>`
    );
    expect(out).toContain('href="https://www.wohnmobile-mittelhessen.de/uploads/x/y.jpg"');
  });
});
