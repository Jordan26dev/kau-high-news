"use client";

import type { ImageLoaderProps } from "next/image";

export default function sanityImageLoader({ src, width, quality }: ImageLoaderProps) {
  const imageUrl = new URL(src);
  if (imageUrl.hostname !== "cdn.sanity.io") return src;

  imageUrl.searchParams.set("auto", "format");
  imageUrl.searchParams.set("fit", "max");
  imageUrl.searchParams.set("w", String(width));
  imageUrl.searchParams.set("q", String(quality ?? 75));
  return imageUrl.toString();
}
