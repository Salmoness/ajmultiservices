import type { Photo } from "@/site";

// One responsive job photo: 480 and 960 px WebP versions from public/img.
export function Img({ photo, sizes, className, priority = false }: { photo: Photo; sizes: string; className?: string; priority?: boolean }) {
  return (
    <img
      className={className}
      src={`/img/${photo.src}-960.webp`}
      srcSet={`/img/${photo.src}-480.webp 480w, /img/${photo.src}-960.webp 960w`}
      sizes={sizes}
      alt={photo.alt}
      width="960"
      height="1280"
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
    />
  );
}
