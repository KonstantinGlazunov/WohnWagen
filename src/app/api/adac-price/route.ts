import { NextResponse } from "next/server";

type Body = {
  model: string;
  from: string;
  to: string;
};

function toGermanDate(dateIso: string) {
  const parts = dateIso.split("-");
  if (parts.length !== 3) return dateIso;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

export async function POST(req: Request) {
  const body = (await req.json()) as Body;
  const model = (body.model || "").trim();
  const from = (body.from || "").trim();
  const to = (body.to || "").trim();

  if (!model || !from || !to) {
    return NextResponse.json(
      { ok: false, error: "Bitte Modell sowie Mietzeitraum angeben." },
      { status: 400 }
    );
  }

  try {
    const { chromium } = await import("playwright");
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 1400 } });

    await page.goto("https://autovermietung.adac.de/wohnmobile/wohnwagen/", {
      waitUntil: "networkidle"
    });

    await page.evaluate(() => {
      document.getElementById("cmpwrapper")?.remove();
    });

    await page.fill("#pickUpLocation", "Weilburg");
    await page.waitForTimeout(1200);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await page.fill("#pickUpDate", toGermanDate(from));
    await page.fill("#dropOffDate", toGermanDate(to));
    await page.click('button[type="submit"]', { force: true });
    await page.waitForTimeout(7000);

    const rawText = (await page.textContent("body")) || "";
    const priceMatches = [...rawText.matchAll(/(\d{2,5}(?:[.,]\d{2})?)\s*€/g)].map(
      (m) => m[1]
    );
    const uniquePrices = [...new Set(priceMatches)];

    const modelLower = model.toLowerCase();
    const modelFound = rawText.toLowerCase().includes(modelLower);
    const scrapedPrice = uniquePrices[0] || null;

    await browser.close();

    if (!scrapedPrice) {
      return NextResponse.json({
        ok: false,
        error:
          "Live-Preis konnte aktuell nicht automatisch ermittelt werden. Bitte Anfrage senden, wir prüfen ADAC manuell."
      });
    }

    return NextResponse.json({
      ok: true,
      source: "ADAC Browser-Suche (Weilburg)",
      price: `${scrapedPrice} €`,
      modelMatched: modelFound
    });
  } catch {
    return NextResponse.json({
      ok: false,
      error:
        "ADAC-Abfrage ist momentan nicht verfügbar. Bitte Anfrage senden, wir melden uns mit dem Preis."
    });
  }
}
