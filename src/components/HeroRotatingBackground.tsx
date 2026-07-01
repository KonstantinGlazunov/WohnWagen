"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

function uniq<T>(items: T[]) {
  return [...new Set(items)];
}

export function HeroRotatingBackground({
  images,
  intervalMs = 5200
}: {
  images: string[];
  intervalMs?: number;
}) {
  const cleaned = useMemo(() => uniq(images).filter(Boolean), [images]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (cleaned.length <= 1) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % cleaned.length);
    }, intervalMs);
    return () => clearInterval(t);
  }, [cleaned.length, intervalMs]);

  const active = cleaned[index] ?? cleaned[0];

  return (
    <div className="absolute inset-0 z-0">
      <div className="relative h-full w-full">
        {cleaned.map((src, i) => {
          const isActive = src === active;
          return (
            <div
              key={`${src}-${i}`}
              className={[
                "absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none",
                isActive ? "opacity-100" : "opacity-0"
              ].join(" ")}
            >
              <Image
                src={src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover object-[50%_40%] brightness-[0.82] contrast-[1.05] saturate-[1.05]"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
