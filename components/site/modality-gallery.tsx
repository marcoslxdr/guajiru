import Image from "next/image";
import type { ModalityImage } from "@/lib/supabase/types";

export function ModalityGallery({ images }: { images: ModalityImage[] }) {
  if (!images.length) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <figure
          key={image.src + index}
          data-reveal
          className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_18px_44px_-30px_rgba(26,26,26,0.35)] ${index === 0 && images.length > 2 ? "sm:col-span-2" : ""} ${images.length === 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
        >
          <div className={`relative overflow-hidden ${images.length === 1 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 640px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
          </div>
          {image.caption ? (
            <figcaption className="mt-auto px-5 py-3.5 text-base font-medium text-muted-foreground">{image.caption}</figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}
