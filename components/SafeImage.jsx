"use client";
import { useState } from "react";

export default function SafeImage({ image, priority = false, className = "" }) {
  const fallback = "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1400";
  const [src, setSrc] = useState(image.src);
  return (
    <figure className={className}>
      <img
        src={src}
        alt={image.alt}
        width={image.width || 1400}
        height={image.height || 900}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onError={() => setSrc(fallback)}
      />
      <figcaption>
        {image.caption}{" "}
        <a href={image.creditUrl} target="_blank" rel="noopener noreferrer">
          {image.credit}
        </a>
      </figcaption>
    </figure>
  );
}
