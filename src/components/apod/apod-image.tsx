"use client";

import { useEffect, useRef } from "react";

/**
 * The day's picture. It's marked `data-ready` once it has loaded and decoded
 * (or failed), which lets `.apod-loader` in globals.css lift the loader so the
 * page and the picture appear together instead of the picture popping in late.
 * The attribute is set on the element directly; React never renders it, so
 * there's no state to keep in sync.
 */
export function ApodImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (!img) return;

    let cancelled = false;
    const markReady = () => {
      if (!cancelled) img.dataset.ready = "";
    };
    // decode() waits until the picture can be painted in one go.
    const decodeThenReady = () => {
      img.decode().then(markReady, markReady);
    };

    // The image can finish before hydration, so its load event is already gone.
    if (img.complete) {
      decodeThenReady();
      return () => {
        cancelled = true;
      };
    }

    img.addEventListener("load", decodeThenReady, { once: true });
    img.addEventListener("error", markReady, { once: true });
    return () => {
      cancelled = true;
      img.removeEventListener("load", decodeThenReady);
      img.removeEventListener("error", markReady);
    };
  }, []);

  return (
    // eslint-disable-next-line @next/next/no-img-element -- remote NASA image; next/image would proxy every day's photo through our optimizer for no gain
    <img
      ref={ref}
      src={src}
      alt={alt}
      data-apod-image=""
      fetchPriority="high"
      loading="eager"
      decoding="async"
      className="block h-auto w-full"
    />
  );
}
