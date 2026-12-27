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
  destacada: z.boolean().default(false),
  fin: z.coerce.date().optional(),
  precio: z.number().positive().optional(),
  imagen: z.string().regex(/^\/fotos\/[\w-]+\.jpg$/).optional(),
};
const conPrecio = {
  antes: z.number().positive().optional(),
  minimo: z.boolean().default(false),
};

// Si n8n sube un enlace sin afiliado, la compilación falla y sigue en línea la versión anterior.
// Las normas de Amazon solo permiten precios de su API: se muestran por decisión del dueño, con la fecha en que se vieron.
const ofertas = defineCollection({
  loader: file("src/data/ofertas.json"),
  schema: z.discriminatedUnion("tienda", [
    z.object({ tienda: z.literal("amazon"), url: z.string().regex(/^https:\/\/www\.amazon\.es\/dp\/[A-Z0-9]{10}\?tag=[\w-]+-21$/), ...comun }),
    z.object({ tienda: z.literal("aliexpress"), url: z.string().startsWith("https://s.click.aliexpress.com/"), ...comun, ...conPrecio }),
  ]),
});

export const collections = { ofertas };
