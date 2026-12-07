import type { CSSProperties } from "react";
import type { Photograph } from "../data/portfolio";
import { photoSource, sourceSet } from "../data/portfolio";

export function PortfolioImage({ photo, sizes = "100vw", eager = false, priority = eager, onReady, style }: { photo: Photograph; sizes?: string; eager?: boolean; priority?: boolean; onReady?: () => void; style?: CSSProperties }) {
  return <picture className="media-picture">
    <source type="image/avif" srcSet={sourceSet(photo.sources.avif)} sizes={sizes} />
    <img src={photoSource(photo)} srcSet={sourceSet(photo.sources.webp)} sizes={sizes}
      width={photo.width} height={photo.height} alt={photo.alt} style={style}
      loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} onLoad={async (event) => {
        const image = event.currentTarget;
        try { await image.decode(); } catch { /* A responsive source may change while decoding. */ }
        if (!image.complete || image.naturalWidth === 0) return;
        image.dataset.loaded = "true";
        onReady?.();
      }} {...{ fetchpriority: priority ? "high" : undefined }} />
  </picture>;
}
