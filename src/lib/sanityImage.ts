export function sanitySocialImageUrl(src: string, alt: string) {
  const imageUrl = new URL(src);
  imageUrl.searchParams.set("auto", "format");
  imageUrl.searchParams.set("fit", "crop");
  imageUrl.searchParams.set("crop", "entropy");
  imageUrl.searchParams.set("w", "1200");
  imageUrl.searchParams.set("h", "630");
  imageUrl.searchParams.set("q", "80");
  return { url: imageUrl.toString(), width: 1200, height: 630, alt };
}
