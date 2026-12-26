import { getCollection } from "astro:content";

// Una promoción terminada no puede seguir anunciada: las ofertas se retiran a los 15 días.
const DIAS = 15;

export async function ofertasVigentes(categoria?: string) {
  const limite = Date.now() - DIAS * 24 * 60 * 60 * 1000;
  const vigentes = await getCollection(
    "ofertas",
    ({ data }) => data.fecha.getTime() > limite && (!data.fin || data.fin.getTime() > Date.now()) && (!categoria || data.categoria === categoria),
  );
  return vigentes.map(({ id, data }) => ({ id, ...data })).sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
}

export type Oferta = Awaited<ReturnType<typeof ofertasVigentes>>[number];

export function descuento(o: Oferta) {
  if (o.tienda !== "aliexpress" || !o.precio || !o.antes || o.antes <= o.precio) return 0;
  return Math.round((1 - o.precio / o.antes) * 100);
}

// Cada oferta sale una sola vez en la portada, en la primera sección que le corresponde.
export function seccionesPortada(ofertas: Oferta[]) {
  const pronto = Date.now() + 2 * 24 * 60 * 60 * 1000;
  let resto = ofertas;
  const sacar = (cumple: (o: Oferta) => boolean) => {
    const elegidas = resto.filter(cumple);
    resto = resto.filter((o) => !cumple(o));
    return elegidas;
  };
  return [
    { nombre: "Los hallazgos del Hombrecillo", frase: "Este sí que merece la pena.", ofertas: sacar((o) => o.destacada) },
    { nombre: "Se escapan", frase: "Yo de ti no me lo pensaba mucho.", ofertas: sacar((o) => !!o.fin && o.fin.getTime() < pronto) },
    { nombre: "Nunca tan barato", frase: "El precio más bajo que he visto.", ofertas: sacar((o) => o.tienda === "aliexpress" && o.minimo) },
    { nombre: "Auténticos chollos", frase: "A mitad de precio o menos.", ofertas: sacar((o) => descuento(o) >= 50) },
    { nombre: "Recién encontradas", frase: "Mira lo que he encontrado.", ofertas: resto },
  ].filter((s) => s.ofertas.length > 0);
}
