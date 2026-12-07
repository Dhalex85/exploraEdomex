import generated from "./generated/photographs.json";
import { asset } from "./assets";

export type ImageSource = { file: string; width: number; height: number };
export type Photograph = {
  id: string;
  title?: string;
  location: string;
  collection: string | null;
  date: string | null;
  alt: string;
  featured: boolean;
  order: number;
  discipline: string;
  width: number;
  height: number;
  sources: { webp: ImageSource[]; avif: ImageSource[] };
};
export const photographs: Photograph[] = [...generated].sort((a, b) => a.order - b.order);
export const sourceSet = (sources: ImageSource[]) => sources.map((item) => `${asset(item.file)} ${item.width}w`).join(", ");
export const photoSource = (photo: Photograph) => asset(photo.sources.webp[photo.sources.webp.length - 1].file);

// Only publish contact details supplied by the owner. No placeholder address.
export const contact: { email: string | null; whatsapp: string | null; instagram: string | null } = {
  email: null, whatsapp: null, instagram: null,
};
