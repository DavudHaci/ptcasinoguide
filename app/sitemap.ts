import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = ["", "/sobre", "/criterios", "/jogo-responsavel", "/contacto", "/termos", "/privacidade"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
