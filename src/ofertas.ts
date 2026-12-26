import { getCollection } from "astro:content";

// Una promoción terminada no puede seguir anunciada: las ofertas se retiran a los 15 días.
const DIAS = 15;

export async function ofertasVigentes(categoria?: string) {
  const limite = Date.now() - DIAS * 24 * 60 * 60 * 1000;
  const vigentes = await getCollection(
    "ofertas",
    ({ data }) => data.fecha.getTime() > limite && (!categoria || data.categoria === categoria),
  );
  return vigentes.map(({ data }) => data).sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
}
