import Link from "next/link";
import { ReactNode } from "react";
import { Button } from "./Button";
import Image from "next/image";
import { readIndex } from "@/lib/content";

function toHref(url: string) {
  if (!url) return "#";
  if (url.startsWith("http")) return url;
  if (url.startsWith("/")) return url;
  return `/${url}`;
}

export async function SiteLayout({ children }: { children: ReactNode }) {
  const index = await readIndex();
  const nav =
    index?.navigation?.map((i) => ({ href: toHref(i.url), label: i.title })) ?? [];

  return (
    <div className="min-h-dvh">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(31,134,255,0.35),transparent_60%)] blur-2xl motion-reduce:animate-none md:animate-wmh-float" />
        <div className="absolute -bottom-48 right-[-220px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.10),transparent_60%)] blur-2xl motion-reduce:animate-none md:animate-wmh-drift" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.65),rgba(0,0,0,0.88))]" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative h-8 w-[62px] overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/12">
              <Image
                src="/assets/logo-womo.png"
                alt="DAS PASSENDE WOHNMOBIL"
                fill
                sizes="62px"
                className="object-contain p-1"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="wmh-display text-sm font-semibold tracking-tight">
                DAS PASSENDE WOHNMOBIL
              </div>
              <div className="text-xs text-white/60">Reisemobile</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex">
            {nav
              .filter((i) => !["/index.html"].includes(i.href))
              .map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className="text-sm text-white/75 transition hover:text-white"
              >
                {i.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="secondary" href="/kontakt.html" className="inline-flex border-white/20 bg-white/10 text-white hover:bg-white/15">
              Anfrage senden
            </Button>
            <Button variant="ghost" href="/pages" className="hidden text-xs sm:inline-flex">
              Import
            </Button>
          </div>
        </div>
        <div className="mx-auto max-w-6xl overflow-x-auto px-4 pb-2 sm:px-6 lg:hidden">
          <nav className="flex min-w-max items-center gap-4 text-sm">
            {nav.filter((i) => !["/index.html"].includes(i.href)).map((i) => (
              <Link key={i.href} href={i.href} className="whitespace-nowrap text-white/70 transition hover:text-white">
                {i.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {children}

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm font-semibold tracking-tight">
                DAS PASSENDE WOHNMOBIL
              </div>
              <div className="mt-1 text-sm text-white/60">
                Wohnmobil-Vermietung
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <Link className="text-white/60 hover:text-white" href="/impressumdatenschutz.html">
                Impressum & Datenschutz
              </Link>
              <Link className="text-white/60 hover:text-white" href="/kontakt.html">
                Kontakt
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
