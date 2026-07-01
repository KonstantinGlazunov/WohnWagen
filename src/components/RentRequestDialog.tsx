"use client";

import { useState } from "react";

export function RentRequestDialog({ vehicleName }: { vehicleName: string }) {
  const [open, setOpen] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [priceState, setPriceState] = useState<{
    loading: boolean;
    text: string;
    ok: boolean;
  }>({ loading: false, text: "", ok: false });

  async function loadPrice() {
    if (!fromDate || !toDate) {
      setPriceState({
        loading: false,
        text: "Bitte zuerst Mietbeginn und Mietende auswählen.",
        ok: false
      });
      return;
    }
    setPriceState({ loading: true, text: "Preis wird bei ADAC abgefragt…", ok: false });
    try {
      const response = await fetch("/api/adac-price", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ model: vehicleName, from: fromDate, to: toDate })
      });
      const data = await response.json();
      if (data?.ok) {
        setPriceState({
          loading: false,
          text: `Richtpreis (${data.source}): ${data.price}${data.modelMatched ? "" : " (Modellabgleich nicht eindeutig)"}`,
          ok: true
        });
      } else {
        setPriceState({
          loading: false,
          text: data?.error || "Preis konnte nicht berechnet werden.",
          ok: false
        });
      }
    } catch {
      setPriceState({
        loading: false,
        text: "Preis konnte nicht berechnet werden.",
        ok: false
      });
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 transition hover:bg-white/90"
      >
        Jetzt mieten
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-black/70"
            onClick={() => setOpen(false)}
            aria-label="Schließen"
          />
          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-white/10 bg-neutral-900 p-5 md:p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold">Mietanfrage</h3>
                <p className="mt-1 text-sm text-white/70">{vehicleName}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-white/20 px-2 py-1 text-sm text-white/80 hover:text-white"
              >
                ×
              </button>
            </div>

            <form className="grid gap-3" action="/kontakt.html" method="get">
              <input type="hidden" name="fahrzeug" value={vehicleName} />
              <label className="text-sm">
                <span className="mb-1 block text-white/80">Modell</span>
                <input
                  readOnly
                  name="modell"
                  value={vehicleName}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2"
                />
              </label>
              <label className="text-sm">
                <span className="mb-1 block text-white/80">Mietbeginn</span>
                <input
                  required
                  name="von"
                  type="date"
                  value={fromDate}
                  onChange={(event) => setFromDate(event.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2"
                />
              </label>
              <label className="text-sm">
                <span className="mb-1 block text-white/80">Mietende</span>
                <input
                  required
                  name="bis"
                  type="date"
                  value={toDate}
                  onChange={(event) => setToDate(event.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2"
                />
              </label>

              <button
                type="button"
                onClick={loadPrice}
                className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
              >
                {priceState.loading ? "ADAC Preis wird geladen…" : "ADAC Preis berechnen"}
              </button>
              {priceState.text ? (
                <div
                  className={`rounded-xl border px-3 py-2 text-sm ${priceState.ok ? "border-emerald-400/50 bg-emerald-500/10 text-emerald-200" : "border-amber-300/40 bg-amber-500/10 text-amber-100"}`}
                >
                  {priceState.text}
                </div>
              ) : null}

              <label className="flex items-center gap-2 text-sm text-white/90">
                <input name="gasflasche_plus_1" type="checkbox" value="ja" />
                +1 Gasflasche
              </label>

              <label className="text-sm">
                <span className="mb-1 block text-white/80">Stühle (Anzahl)</span>
                <input name="stuehle" type="number" min={0} defaultValue={0} className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2" />
              </label>

              <label className="text-sm">
                <span className="mb-1 block text-white/80">Tische (Anzahl)</span>
                <input name="tische" type="number" min={0} defaultValue={0} className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2" />
              </label>

              <label className="flex items-center gap-2 text-sm text-white/90">
                <input name="zusatz_sanitaerreinigung" type="checkbox" value="ja" />
                Zusätzliche Sanitärreinigung
              </label>

              <button type="submit" className="mt-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-white/90">
                Anfrage senden
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
