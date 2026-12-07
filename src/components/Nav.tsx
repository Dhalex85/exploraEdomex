import type { ReactNode } from "react";
import { Brand } from "./brand/Brand";
import { contact } from "../data/portfolio";

export function Nav({ children }: { children?: ReactNode }) {
  const href = contact.email ? `mailto:${contact.email}` : contact.whatsapp ? `https://wa.me/${contact.whatsapp}` : contact.instagram;
  return <header className="site-header"><Brand /><div className="header-actions">{href && <a className="hiring-link" href={href}>Contrataciones</a>}{children}</div></header>;
}
