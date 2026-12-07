import { photographs } from "../data/portfolio";
import { PortfolioGallery } from "../components/PortfolioGallery";

export function HomePage() {
  return <section className="portfolio-gallery" id="fotografia" aria-label="Galería fotográfica">
    <h1 className="sr-only">Explora Edomex. Fotografía aérea.</h1>
    <PortfolioGallery photos={photographs} />
  </section>;
}
