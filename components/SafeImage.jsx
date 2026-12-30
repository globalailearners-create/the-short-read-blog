"use client";
import { useState } from "react";

function pexelsVariant(src, width) {
  const url = new URL(src);
  url.searchParams.set("auto", "compress");
  url.searchParams.set("cs", "tinysrgb");
  url.searchParams.set("w", String(width));
  url.searchParams.set("h", String(Math.round(width * 9 / 16)));
  url.searchParams.set("fit", "crop");
  url.searchParams.set("q", width >= 1280 ? "82" : "80");
  return url.toString();
}

function localVariant(src, width) {
  return src.replace(/\.webp$/i, `-${width}.webp`);
}

export default function SafeImage({ image, priority = false, className = "", sizes = "(max-width: 760px) calc(100vw - 32px), 760px" }) {
  const fallback = "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop&q=82";
  const [src, setSrc] = useState(image.src);
  const isPexels = src.includes("images.pexels.com/photos/");
  const isLocalWebp = src.startsWith("/images/") && src.endsWith(".webp");
  const srcSet = isPexels
    ? [640, 960, 1280, 1600, 1920].map((width) => `${pexelsVariant(src, width)} ${width}w`).join(", ")
    : isLocalWebp
      ? [640, 960, 1200].map((width) => `${localVariant(src, width)} ${width}w`).join(", ")
      : undefined;
  return (
    <figure className={className}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={image.alt}
        title={image.title || image.alt}
        width={image.width || 1600}
        height={image.height || 900}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onError={() => {
          if (src !== fallback) setSrc(fallback);
        }}
      />
      <figcaption>
        {image.caption}{" "}
        <span>{image.credit}</span>
      </figcaption>
    </figure>
  );
}
