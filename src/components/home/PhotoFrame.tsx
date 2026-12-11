import Image from "next/image";
import { Camera } from "lucide-react";
import type { Photo } from "@/data/photos";

type Tone = "navy" | "green" | "neuro" | "teal";

const GRAD: Record<Tone, string> = {
  navy: "bg-gradient-to-br from-navy to-[#123f4f]",
  green: "bg-gradient-to-br from-green to-[#1d5f4a]",
  neuro: "bg-gradient-to-br from-purple to-teal",
  teal: "bg-gradient-to-br from-teal to-navy",
};

/**
 * Art-directed photo slot. Renders the configured photograph with next/image (AVIF/WebP, responsive).
 * Until a photo is supplied it shows a branded gradient cover labelled "Photo to be added"
 * (hover shows the file path and size to supply; see HANDOVER.md for the full photo brief).
 */
export function PhotoFrame({
  photo, sizes, priority, tone = "navy", className = "", showNote = true, imgClassName = "",
}: {
  photo: Photo; sizes: string; priority?: boolean; tone?: Tone; className?: string; showNote?: boolean;
  captionAlign?: "left" | "right"; captionTop?: boolean; imgClassName?: string;
}) {
  if (photo.src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} fetchPriority={priority ? "high" : undefined} className={`object-cover ${imgClassName}`} style={{ objectPosition: photo.position ?? "50% 50%" }} />
        {showNote && photo.representative && (
          <span className="absolute right-3 bottom-3 rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-sm">Representative image</span>
        )}
      </div>
    );
  }

  const grad = GRAD[tone];
  return (
    <div role="img" aria-label={`Photo to be added: ${photo.brief}`} title={photo.file ? `Add photo: ${photo.file} (${photo.spec ?? ""})` : undefined} className={`@container relative overflow-hidden ${grad} ${className}`}>
      <div aria-hidden className={`dot-grid-light absolute inset-0 ${imgClassName}`} />
      <div aria-hidden className="absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
      <Camera aria-hidden className="absolute top-1/2 left-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-white/20" />
      <span className="absolute bottom-3 left-3 rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white/80 backdrop-blur-sm">Photo to be added</span>
    </div>
  );
}
