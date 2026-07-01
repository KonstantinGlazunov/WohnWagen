import { Button } from "@/components/Button";
import { readPage } from "@/lib/content";
import { HeroRotatingBackground } from "@/components/HeroRotatingBackground";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const importedHome = await readPage("index.html");
  const heroImages = importedHome?.images?.slice(0, 6) ?? [];

  return (
    <main className="overflow-hidden bg-slate-50 text-slate-950">
      <section className="relative overflow-hidden bg-white">
        {heroImages.length > 0 ? (
          <HeroRotatingBackground images={heroImages} intervalMs={4800} />
        ) : null}
        <div className="absolute inset-0 bg-white/45" />
        <div className="absolute left-1/2 top-0 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-brand-100/80 blur-3xl opacity-70 animate-blob" />
        <div className="absolute -right-24 top-14 h-[320px] w-[320px] rounded-full bg-slate-200/70 blur-3xl animate-blob" />
        <div className="absolute inset-x-0 bottom-[-120px] h-[260px] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_55%)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-slate-600 shadow-sm shadow-slate-200/70 motion-safe:animate-fade-in-up" style={{ animationDelay: "120ms" }}>
                Wohnmobile Mittelhessen
              </div>
              <div className="space-y-6">
                <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl motion-safe:animate-fade-in-up" style={{ animationDelay: "180ms" }}>
                  Wohnmobil mieten in Mittelhessen — professionell, modern und persönlich.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl motion-safe:animate-fade-in-up" style={{ animationDelay: "240ms" }}>
                  Wir bringen die Erfahrung der Region in deinen Urlaub. Entdecke gepflegte Fahrzeuge, faire Preise und eine Mietabwicklung, die dich entspannt starten lässt.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Button href="/wohnmobile.html" className="bg-slate-950 text-white hover:bg-slate-900 motion-safe:animate-slide-in-left" style={{ animationDelay: "300ms" }}>
                  Wohnmobile entdecken
                </Button>
                <Button variant="secondary" href="/kontakt.html" className="border-slate-200 bg-white text-slate-950 hover:bg-slate-100 motion-safe:animate-slide-in-right" style={{ animationDelay: "340ms" }}>
                  Anfrage senden
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { title: "40+ Fahrzeuge", subtitle: "Camping-Modelle für jede Reise" },
                  { title: "Übergabe in Weilburg", subtitle: "Persönlich, schnell, zuverlässig" },
                  { title: "Fair kalkuliert", subtitle: "Transparente Preise ohne Überraschungen" }
                ].map((item, index) => (
                  <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-200/70 motion-safe:animate-fade-in-up" style={{ animationDelay: `${380 + index * 80}ms` }}>
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{item.subtitle}</p>
                    <p className="mt-4 text-2xl font-semibold text-slate-950">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-900/95 p-6 shadow-[0_40px_120px_rgba(15,23,42,0.18)] motion-safe:animate-slide-in-right" style={{ animationDelay: "260ms" }}>
                <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(30,64,175,0.20),transparent_80%)]" />
                <div className="absolute -right-10 top-10 h-24 w-24 rounded-full bg-cyan-400/15 blur-3xl animate-blob" />
                <div className="relative space-y-6 rounded-[1.5rem] bg-slate-950/95 p-6">
                  <div className="flex items-start gap-4 text-white/90">
                    <div className="space-y-3">
                      <Link href="/vw-grand-california-600.html" className="inline-block text-2xl font-semibold transition hover:text-cyan-200">
                        VW Grand California
                      </Link>
                      <div className="inline-flex rounded-3xl bg-cyan-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
                        Bestseller
                      </div>
                    </div>
                    <div className="ml-auto overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/80">
                      <Link href="/vw-grand-california-600.html" className="block transition hover:opacity-90">
                        <div className="relative h-20 w-44">
                          <Image
                            src="https://www.wohnmobile-mittelhessen.de/uploads/1/2/1/8/121894516/editor/vw-grand-california.png?1705965375"
                            alt="VW Grand California"
                            fill
                            sizes="176px"
                            className="object-contain object-center"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>

                  <div className="grid gap-4 rounded-[1.5rem] bg-slate-800/90 p-5">
                    {[
                      { label: "Personen", value: "4" },
                      { label: "Getriebe", value: "Automatik" },
                      { label: "Schlafplätze", value: "4" }
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between text-sm text-slate-300">
                        <span>{item.label}</span>
                        <span className="font-semibold text-white">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      { label: "Reinigungsservice", value: "inklusive" },
                      { label: "Versicherung", value: "voller Schutz" }
                    ].map((item, index) => (
                      <div key={item.label} className="rounded-3xl border border-slate-700/80 bg-slate-800/90 p-4 text-sm text-slate-300 motion-safe:animate-fade-in-up" style={{ animationDelay: `${520 + index * 60}ms` }}>
                        <p className="font-semibold text-white">{item.label}</p>
                        <p className="mt-2">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-12 left-0 right-0 mx-auto flex max-w-md justify-between rounded-[2rem] bg-white/95 px-6 py-5 shadow-[0_20px_50px_rgba(15,23,42,0.12)] ring-1 ring-slate-200 motion-safe:animate-fade-in-up" style={{ animationDelay: "720ms" }}>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Booking</p>
                  <Link href="/vw-grand-california-600.html" className="mt-2 inline-block text-xl font-semibold text-slate-950 transition hover:text-cyan-700">
                    Mieten
                  </Link>
                </div>
                <div className="flex flex-col items-end text-sm text-slate-500">
                  <span className="font-semibold text-slate-950">24h</span>
                  <span>Antwortrate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative">
        <div
          className="pointer-events-none absolute inset-0 opacity-100"
          style={{
            backgroundImage: "url('/assets/wohnwagenreise.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "scroll"
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-black/83" />

      <section className="relative mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Klar strukturiert</p>
            <h2 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
              Eine neue Landing für Wohnmobile, die wirkt wie ein modernes Reise-Tool.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-50">
              Klare Flächen, erkennbare Hierarchie und prägnante Datenkarten – wir zeigen das Fahrzeug, die Sicherheit und die Buchung direkt auf den ersten Blick.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                title: "Schnelle Filter",
                description: "Finde dein Wohnmobil nach Größe, Personenanzahl und Ausstattung."
              },
              {
                title: "Transparente Preise",
                description: "Alle Kosten offen, ohne versteckte Gebühren."
              },
              {
                title: "Persönliche Beratung",
                description: "Übergabe mit Regionalkenntnis und Tipps für Mittelhessen."
              },
              {
                title: "Hochwertige Fahrzeuge",
                description: "Sauber, gepflegt und geprüft für deine Reise."
              }
            ].map((item) => (
              <article key={item.title} className="rounded-[2rem] border border-white/25 bg-black/55 p-8 shadow-sm shadow-slate-200/20">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-50">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-slate-950/90 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="rounded-[2rem] bg-slate-900/95 p-10 shadow-[0_40px_120px_rgba(15,23,42,0.32)] ring-1 ring-slate-700/80 sm:p-14">
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Bereit für deinen Urlaub?</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Lass uns gemeinsam das perfekte Wohnmobil finden.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                  Wir unterstützen dich bei der Auswahl, der Anfrage und der Übergabe — mit Erfahrung aus Mittelhessen und echter Betreuung vor Ort.
                </p>
              </div>
              <div className="grid gap-4 rounded-[2rem] border border-slate-700 bg-slate-950/95 p-8">
                {[
                  { label: "Telefon", value: "Auf Anfrage" },
                  { label: "Mobil", value: "Auf Anfrage" },
                  { label: "E-Mail", value: "kontakt@beispiel.de" }
                ].map((item) => (
                  <div key={item.label} className="text-sm text-slate-300">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
                    <p className="mt-2 text-base font-semibold text-white">{item.value}</p>
                  </div>
                ))}
                <Button
                  href="/kontakt.html"
                  className="mt-4 w-full justify-center border border-cyan-300/30 bg-slate-50 text-slate-950 shadow-[0_18px_50px_rgba(8,15,30,0.35)] hover:bg-white"
                >
                  Anfrage senden
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Imported content gallery section */}
      {importedHome?.contentHtml && (
        <section className="relative mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20">
          <div className="prose prose-sm max-w-none">
            <div
              dangerouslySetInnerHTML={{ 
                __html: importedHome.contentHtml.replace(/src="\/uploads\//g, 'src="https://www.wohnmobile-mittelhessen.de/uploads/').replace(/href="\/uploads\//g, 'href="https://www.wohnmobile-mittelhessen.de/uploads/')
              }}
              className="[&_img]:max-w-full [&_img]:rounded-lg [&_img]:shadow-md [&_a_img]:cursor-pointer [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:mt-8 [&_h2]:mb-6 [&_img]:not-prose"
            />
          </div>
        </section>
      )}
      </div>
    </main>
  );
}
