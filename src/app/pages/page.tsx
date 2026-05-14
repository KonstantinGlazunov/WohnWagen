import Link from "next/link";
import { readIndex } from "@/lib/content";

export default async function PagesIndex() {
  const index = await readIndex();

  if (!index) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-2xl font-semibold tracking-tight">Pages</h1>
        <p className="mt-3 text-white/70">
          No imported content found. Run{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5">npm run import:live</code>.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Imported pages</h1>
          <p className="mt-2 text-sm text-white/60">
            Imported at {new Date(index.importedAt).toLocaleString("de-DE")}
          </p>
        </div>
        <Link className="text-sm text-white/70 hover:text-white" href="/">
          Home
        </Link>
      </div>

      <ul className="mt-10 grid gap-3">
        {index.pages.map((p) => (
          <li
            key={p.slug}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
          >
            <Link className="block" href={`/pages/${p.slug}`}>
              <div className="text-base font-medium">{p.title || p.slug}</div>
              <div className="mt-1 text-sm text-white/60">{p.url}</div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

