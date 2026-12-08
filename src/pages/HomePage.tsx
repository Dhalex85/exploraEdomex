import { useState } from "react";
import { photographs } from "../data/portfolio";
import { PortfolioGallery } from "../components/PortfolioGallery";
import { shufflePhotographs } from "../lib/shufflePhotographs";

export function HomePage() {
  const [sequence] = useState(() => shufflePhotographs(photographs));
  return <section className="portfolio-gallery" id="fotografia" aria-label="Galería fotográfica">
    <h1 className="sr-only">Explora Edomex. Fotografía aérea.</h1>
    <PortfolioGallery photos={sequence} />
  </section>;
}
