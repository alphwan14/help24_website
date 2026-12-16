import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { PHOTOS, type PhotoId } from "@/lib/photos";
import { DARK } from "@/lib/tokens";

/**
 * A photograph, or the frame one will go in.
 *
 * Server-only. It checks `public/photos/` for the slot's file when the page
 * is built, so adding a photo is adding a file (see lib/photos.ts). With no
 * file, it renders an empty frame of exactly the photo's shape: the brief in
 * small type and a camera mark, nothing that pretends to be an image.
 *
 * `fill` puts the slot inside a parent that already has a size (the
 * full-bleed band); otherwise the slot sizes itself from the spec's ratio.
 * `tone="dark"` is for frames that carry white text on top, where an empty
 * frame has to be as dark as a real photograph plus its scrim would be.
 */

const EXTENSIONS = ["jpg", "jpeg", "webp", "avif", "png"];

function sourceFor(id: PhotoId): string | null {
  for (const ext of EXTENSIONS) {
    if (existsSync(join(process.cwd(), "public", "photos", `${id}.${ext}`))) {
      return `/photos/${id}.${ext}`;
    }
  }
  return null;
}

interface Props {
  id: PhotoId;
  sizes: string;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  tone?: "page" | "dark";
}

export function PhotoSlot({ id, sizes, className = "", fill = false, priority = false, tone = "page" }: Props) {
  const spec = PHOTOS[id];
  const src = sourceFor(id);
  const frame = fill ? "absolute inset-0" : "relative w-full";
  const style = fill ? undefined : { aspectRatio: spec.ratio };

  if (src) {
    return (
      <div className={`${frame} overflow-hidden ${className}`} style={style}>
        <Image
          src={src}
          alt={spec.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: spec.focus ?? "50% 50%" }}
        />
      </div>
    );
  }

  const dark = tone === "dark";
  return (
    <div
      className={`${frame} overflow-hidden ${dark ? "" : "bg-surface"} ${className}`}
      style={{ ...style, ...(dark ? { backgroundColor: DARK["card-hover"] } : {}) }}
      role="img"
      aria-label={`Photo to come: ${spec.alt}`}
      data-photo-slot={id}
    >
      <div
        className={`absolute left-4 top-4 flex items-center gap-2 text-label-md font-medium ${
          dark ? "text-white/70" : "text-text-tertiary"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          width={14}
          height={14}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M3 8h3.5l1.8-2.5h7.4L17.5 8H21v11H3z M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
        </svg>
        {spec.brief}
      </div>
    </div>
  );
}
