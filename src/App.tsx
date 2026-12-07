import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { NotFound } from "./pages/NotFound";
import { useRouteScroll } from "./hooks/useRouteScroll";

function RouteEffects() {
  const location = useLocation();
  useRouteScroll();
  useEffect(() => {
    const isHome = location.pathname === "/";
    const title = isHome ? "EXPLORA EDOMEX · Fotografía aérea" : "Página no encontrada · EXPLORA EDOMEX";
    const description = "Fotografía aérea de Teotihuacán y Otumba. Galería de Explora Edomex.";
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[name="robots"]')?.setAttribute("content", isHome ? "index,follow" : "noindex,follow");
  }, [location.pathname]);
  return null;
}
function LegacyPlace() {
  const { slug } = useParams();
  return ["estacion-otumba", "restaurante-san-francisco", "mi-restaurante"].includes(slug ?? "") ? <Navigate to="/#fotografia" replace /> : <NotFound />;
}
function Layout() {
  return <><RouteEffects /><a className="skip-link" href="#contenido" onClick={(event) => { event.preventDefault(); document.getElementById("contenido")?.focus(); document.getElementById("contenido")?.scrollIntoView(); }}>Saltar al contenido</a><main id="contenido" tabIndex={-1}><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/fotografia" element={<Navigate to="/#fotografia" replace />} />
    <Route path="/fotografia/:slug" element={<Navigate to="/#fotografia" replace />} />
    <Route path="/municipios/*" element={<Navigate to="/#fotografia" replace />} />
    <Route path="/destinos/:slug" element={<LegacyPlace />} />
    <Route path="*" element={<NotFound />} />
  </Routes></main></>;
}
export default function App() { return <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "") || undefined}><Layout /></BrowserRouter>; }
