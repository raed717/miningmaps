"use client";

import { useState } from "react";
import { ImageOff, Star } from "lucide-react";
import { mono } from "@/lib/fonts";

/** Only images on our Cloudinary account can be published as a card image (see the admin approve route). */
const OUR_CLOUDINARY = "https://res.cloudinary.com/dfytfu2jq/image/upload/";
const IMAGE_FILE = /\.(jpe?g|png|webp|gif|avif)(\?[^\s]*)?$/i;
const CLOUDINARY_IMAGE = /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//;

function isImageLink(url: string) {
  return IMAGE_FILE.test(url) || CLOUDINARY_IMAGE.test(url);
}

/** A smaller copy for our own Cloudinary images; other hosts are shown as they are. */
function thumbnailUrl(url: string) {
  return url.startsWith(OUR_CLOUDINARY) ? url.replace(OUR_CLOUDINARY, `${OUR_CLOUDINARY}c_limit,w_480,q_auto,f_auto/`) : url;
}

function host(url: string) {
  try {
    const name = new URL(url).hostname.replace(/^www\./, "");
    return name === "res.cloudinary.com" ? "Cloudinary" : name;
  } catch {
    return url;
  }
}

/**
 * The provider's "photo links" as thumbnails. Links that aren't direct images (Google Drive,
 * Dropbox folders…) stay plain links. While approving, an image on our Cloudinary account can be
 * picked as the card image.
 */
export function PhotoLinks({
  text,
  picking,
  cardImage,
  onUseAsCard,
}: {
  text: string;
  picking: boolean;
  cardImage: string;
  onUseAsCard: (url: string) => void;
}) {
  const urls = Array.from(new Set(text.split(/\s+/).filter((t) => /^https?:\/\//.test(t))));
  const images = urls.filter(isImageLink);
  const others = urls.filter((u) => !isImageLink(u));
  if (!urls.length) return null;

  return (
    <div className="mt-4 space-y-4 border-t border-border pt-4">
      <div className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>
        Photo links: {urls.length}
      </div>

      {images.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((url, i) => (
            <PhotoLink
              key={url}
              url={url}
              index={i}
              canUse={picking && url.startsWith(OUR_CLOUDINARY)}
              isCard={cardImage === url}
              onUse={() => onUseAsCard(url)}
            />
          ))}
        </ul>
      )}

      {others.length > 0 && (
        <ul className="space-y-1.5">
          {others.map((url) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="block truncate text-sm text-primary underline underline-offset-4">
                {url}
              </a>
            </li>
          ))}
        </ul>
      )}

      {picking && images.some((u) => !u.startsWith(OUR_CLOUDINARY)) && (
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Photos on other sites can&apos;t be the card image: copy one to Cloudinary first and paste its address below.
        </p>
      )}
    </div>
  );
}

function PhotoLink({
  url,
  index,
  canUse,
  isCard,
  onUse,
}: {
  url: string;
  index: number;
  canUse: boolean;
  isCard: boolean;
  onUse: () => void;
}) {
  const [broken, setBroken] = useState(false);
  return (
    <li className={`border bg-background ${isCard ? "border-primary" : "border-border"}`}>
      <a href={url} target="_blank" rel="noopener noreferrer" title="Open full size" className="block bg-black">
        {broken ? (
          <span className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 text-[11px] text-muted-foreground">
            <ImageOff className="h-5 w-5" /> No preview
          </span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- provider-supplied link on any host
          <img
            src={thumbnailUrl(url)}
            alt={`Photo ${index + 1} from the provider`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setBroken(true)}
            className="aspect-[4/3] w-full object-contain"
          />
        )}
      </a>
      <div className="flex items-center justify-between gap-2 px-2.5 py-2">
        <span className={`truncate text-[10px] uppercase tracking-[0.12em] text-muted-foreground ${mono.className}`} title={url}>
          {host(url)}
        </span>
        {canUse && (
          <button
            type="button"
            aria-pressed={isCard}
            aria-label={`Use photo ${index + 1} as card image`}
            onClick={onUse}
            className={`inline-flex shrink-0 items-center gap-1 text-[11px] ${isCard ? "text-primary" : "text-muted-foreground hover:text-white"}`}
          >
            <Star className={`h-3.5 w-3.5 ${isCard ? "fill-current" : ""}`} /> Card
          </button>
        )}
      </div>
    </li>
  );
}
