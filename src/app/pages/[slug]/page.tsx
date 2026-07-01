import { notFound } from "next/navigation";
import { readPage } from "@/lib/content";
import { normalizeWeeblyHtml } from "@/lib/normalizeWeeblyHtml";
import fs from "node:fs/promises";
import path from "node:path";

export async function generateStaticParams() {
  const pagesDir = path.join(process.cwd(), "content", "pages");
  const entries = await fs.readdir(pagesDir);
  return entries
    .filter((name) => name.endsWith(".json"))
    .map((name) => name.replace(/\.json$/, ""))
    .filter((slug) => slug !== "index.html")
    .map((slug) => ({ slug }));
}

export default async function ImportedPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await readPage(slug);
  if (!page) notFound();

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-balance text-3xl font-semibold tracking-tight">
        {page.title || slug}
      </h1>
      {page.description ? (
        <p className="mt-3 max-w-3xl text-pretty text-white/70">
          {page.description}
        </p>
      ) : null}

      <div className="prose prose-invert mt-10 max-w-none prose-headings:tracking-tight prose-a:text-white">
        <div
          className="wmh-content"
          dangerouslySetInnerHTML={{ __html: normalizeWeeblyHtml(page.contentHtml) }}
        />
      </div>
    </main>
  );
}
