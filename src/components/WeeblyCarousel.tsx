"use client";

import type { CSSProperties, SyntheticEvent } from "react";

function uniq<T>(items: T[]) {
  return [...new Set(items)];
}

function prioritizeVisibleFirst(images: string[]) {
  const score = (url: string) => {
    const lower = url.toLowerCase();
    if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return 0;
    if (lower.endsWith(".webp")) return 1;
    if (lower.endsWith(".png")) return 2;
    return 3;
  };
  return [...images].sort((a, b) => score(a) - score(b));
}

function fallbackCandidates(url: string) {
  const out: string[] = [];
  if (/_1\.(png|jpg|jpeg|webp)$/i.test(url)) {
    out.push(url.replace(/_1\.(png|jpg|jpeg|webp)$/i, ".$1"));
  } else if (/\.(png|jpg|jpeg|webp)$/i.test(url)) {
    out.push(url.replace(/\.(png|jpg|jpeg|webp)$/i, "_1.$1"));
  }
  if (/\/uploads\//.test(url)) {
    out.push("/assets/logo-womo.png");
  }
  return out;
}

function onImageError(event: SyntheticEvent<HTMLImageElement>) {
  const img = event.currentTarget;
  const tried = (img.dataset.fallbackTried || "").split("||").filter(Boolean);
  const current = img.getAttribute("src") || "";
  const candidates = fallbackCandidates(current).filter((candidate) => !tried.includes(candidate));
  const next = candidates[0];
  if (next) {
    img.dataset.fallbackTried = [...tried, next].join("||");
    img.src = next;
    return;
  }
  img.style.opacity = "0";
}

export function WeeblyCarousel({ images }: { images: string[] }) {
  const urls = prioritizeVisibleFirst(uniq(images).filter(Boolean));
  if (!urls.length) return null;

  const name = `wmh-carousel-${Math.random().toString(36).slice(2)}`;
  const maxThumbs = Math.min(urls.length, 12);

  return (
    <div
      className="wmh-carousel my-8"
      data-carousel={name}
      style={
        {
          ["--wmh-carousel-count" as any]: maxThumbs,
          ["--wmh-carousel-slides" as any]: urls.length
        } as CSSProperties
      }
    >
      {urls.map((_, i) => (
        <input
          key={i}
          className="wmh-carousel-radio"
          type="radio"
          name={name}
          id={`${name}-${i}`}
          defaultChecked={i === 0}
        />
      ))}

      <div className="wmh-carousel-viewport">
        <div className="wmh-carousel-track">
          {urls.map((u, i) => (
            <div key={u} className="wmh-carousel-slide">
              <a href={u} target="_blank" rel="noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={u}
                  alt=""
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  onError={onImageError}
                />
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="wmh-carousel-thumbs">
        {urls.slice(0, 12).map((u, i) => (
          <label key={u} className="wmh-carousel-thumb" htmlFor={`${name}-${i}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt="" loading="lazy" decoding="async" onError={onImageError} />
          </label>
        ))}
      </div>
    </div>
  );
}
