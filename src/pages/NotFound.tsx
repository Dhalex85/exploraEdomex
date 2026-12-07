import { Link } from "react-router-dom";
import { Brand } from "../components/brand/Brand";
export function NotFound() {
  return <section className="not-found"><Brand /><h1>Página no encontrada.</h1><Link className="back-link" to="/">Volver a la galería</Link></section>;
}
