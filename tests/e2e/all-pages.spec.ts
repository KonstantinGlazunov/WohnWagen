import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";

type PageIndex = {
  pages: { url: string; slug: string }[];
};

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 }
];

async function readIndex(): Promise<PageIndex> {
  const raw = await fs.readFile(path.join(process.cwd(), "content", "index.json"), "utf8");
  return JSON.parse(raw) as PageIndex;
}

function localPathFromUrl(url: string) {
  const u = new URL(url);
  return u.pathname === "/" ? "/" : u.pathname;
}

test("all imported pages render (no 500)", async ({ page, baseURL }) => {
  const index = await readIndex();
  for (const p of index.pages) {
    const localPath = localPathFromUrl(p.url);
    const res = await page.goto(`${baseURL}${localPath}`, { waitUntil: "domcontentloaded" });
    expect(res?.status(), `${localPath} status`).toBeLessThan(500);
  }
});

test("screenshots (layout smoke)", async ({ page, baseURL }) => {
  const index = await readIndex();
  const outDir = path.join(process.cwd(), "artifacts", "screenshots");
  await fs.mkdir(outDir, { recursive: true });

  for (const p of index.pages) {
    const localPath = localPathFromUrl(p.url);
    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(`${baseURL}${localPath}`, { waitUntil: "networkidle" });
      await expect(page).toHaveTitle(/.+/);

      const safe = localPath.replace(/\//g, "_").replace(/^_/, "").replace(/[^a-z0-9._-]/gi, "-");
      await page.screenshot({
        path: path.join(outDir, `${safe || "home"}__${vp.name}.png`),
        fullPage: true
      });
    }
  }
});

