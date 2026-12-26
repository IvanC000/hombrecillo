import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";
import { CATEGORIAS } from "./categorias";

const claves = Object.keys(CATEGORIAS) as [string, ...string[]];
const comun = {
  titulo: z.string().min(1),
  comentario: z.string(),
  categoria: z.enum(claves),
  fecha: z.coerce.date(),
};

// Si n8n sube un enlace sin afiliado, la compilación falla y sigue en línea la versión anterior.
const ofertas = defineCollection({
  loader: file("src/data/ofertas.json"),
  schema: z.discriminatedUnion("tienda", [
    z.object({ tienda: z.literal("amazon"), url: z.string().regex(/^https:\/\/www\.amazon\.es\/dp\/[A-Z0-9]{10}\?tag=[\w-]+-21$/), ...comun }),
    z.object({ tienda: z.literal("aliexpress"), url: z.string().startsWith("https://s.click.aliexpress.com/"), ...comun }),
  ]),
});

export const collections = { ofertas };
