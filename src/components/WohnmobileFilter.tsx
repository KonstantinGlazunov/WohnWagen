"use client";

import { useMemo, useState } from "react";
import type { WohnmobileCatalogItem } from "@/lib/wohnmobileCatalog";
import { RentRequestDialog } from "@/components/RentRequestDialog";

export function WohnmobileFilter({ items }: { items: WohnmobileCatalogItem[] }) {
  const [persons, setPersons] = useState<string>("all");
  const [license, setLicense] = useState<string>("all");
  const [activeByHref, setActiveByHref] = useState<Record<string, number>>({});
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const personsOk =
        persons === "all" ||
        (item.personsMax !== null && item.personsMax >= Number.parseInt(persons, 10));
      const licenseOk = license === "all" || item.licenseCategory === license;
      return personsOk && licenseOk;
    });
  }, [items, license, persons]);

  return (
    <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Wohnmobile filtern</h2>
          <p className="mt-1 text-sm text-white/70">
            Filter nach maximaler Personenanzahl und Führerscheinklasse.
          </p>
        </div>
        <div className="text-sm text-white/70">Treffer: {filtered.length}</div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1.5 block text-white/80">Maximale Anzahl Personen</span>
          <select
            value={persons}
            onChange={(event) => setPersons(event.target.value)}
            className="w-full rounded-xl border border-white/15 bg-white px-3 py-2 text-neutral-900 outline-none focus:border-blue-400"
          >
            <option value="all">Alle</option>
            <option value="2">Ab 2</option>
            <option value="3">Ab 3</option>
            <option value="4">Ab 4</option>
            <option value="5">Ab 5</option>
            <option value="6">Ab 6</option>
          </select>
        </label>

        <label className="text-sm">
          <span className="mb-1.5 block text-white/80">Kategorie Führerschein</span>
          <select
            value={license}
            onChange={(event) => setLicense(event.target.value)}
            className="w-full rounded-xl border border-white/15 bg-white px-3 py-2 text-neutral-900 outline-none focus:border-blue-400"
          >
            <option value="all">Alle</option>
            <option value="B">B</option>
            <option value="C1">C1</option>
            <option value="C">C</option>
            <option value="Nicht angegeben">Nicht angegeben</option>
          </select>
        </label>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <article key={item.href} className="overflow-hidden rounded-2xl border border-white/10 bg-black/25">
            <a href={item.href} className="block">
              {item.image ? (
                <div className={`relative h-44 w-full ${loadedImages[`cover:${item.href}`] ? "" : "wmh-skeleton"}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`h-44 w-full object-cover transition-opacity duration-300 ${loadedImages[`cover:${item.href}`] ? "opacity-100" : "opacity-0"}`}
                    loading="lazy"
                    decoding="async"
                    onLoad={() =>
                      setLoadedImages((prev) => ({ ...prev, [`cover:${item.href}`]: true }))
                    }
                  />
                </div>
              ) : (
                <div className="flex h-44 w-full items-center justify-center bg-white/5 text-sm text-white/60">
                  Kein Vorschaubild verfügbar
                </div>
              )}
            </a>
            {item.images.length > 1 ? (
              <div className="border-t border-white/10 p-2">
                <div
                  className={`relative h-44 w-full rounded-lg ${(loadedImages[`main:${item.href}:${activeByHref[item.href] ?? 0}`] ?? false) ? "" : "wmh-skeleton"}`}
                >
                  <img
                    src={item.images[activeByHref[item.href] ?? 0] || item.images[0]}
                    alt={item.title}
                    className={`h-44 w-full rounded-lg object-cover transition-opacity duration-300 ${(loadedImages[`main:${item.href}:${activeByHref[item.href] ?? 0}`] ?? false) ? "opacity-100" : "opacity-0"}`}
                    loading="lazy"
                    decoding="async"
                    onLoad={() =>
                      setLoadedImages((prev) => ({
                        ...prev,
                        [`main:${item.href}:${activeByHref[item.href] ?? 0}`]: true
                      }))
                    }
                  />
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {item.images.slice(0, 8).map((imageUrl, idx) => (
                    <button
                      key={`${item.href}-${imageUrl}`}
                      type="button"
                      onClick={() => setActiveByHref((prev) => ({ ...prev, [item.href]: idx }))}
                      className="overflow-hidden rounded-md border border-white/15"
                    >
                      <img
                        src={imageUrl}
                        alt=""
                        className={`h-14 w-full object-cover transition-opacity duration-300 ${(loadedImages[`thumb:${item.href}:${idx}`] ?? false) ? "opacity-100" : "opacity-0"}`}
                        loading="lazy"
                        decoding="async"
                        onLoad={() =>
                          setLoadedImages((prev) => ({
                            ...prev,
                            [`thumb:${item.href}:${idx}`]: true
                          }))
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            <div className="space-y-3 p-4">
              <h3 className="text-base font-semibold leading-snug">{item.title}</h3>
              <div className="text-sm text-white/70">
                <div>Max. Personen: {item.personsMax ?? "n/a"}</div>
                <div>zGM: {item.grossWeightKg ? `${item.grossWeightKg} kg` : "nicht angegeben"}</div>
                <div>Führerschein: {item.licenseCategory}</div>
              </div>
              <RentRequestDialog vehicleName={item.title} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
