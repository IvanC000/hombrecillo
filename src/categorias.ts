// Nombre y trazo del icono (24 × 24) de cada categoría.
export const CATEGORIAS: Record<string, { nombre: string; icono: string }> = {
  tecnologia: { nombre: "Tecnología", icono: "M4 5h16v11H4zM2 20h20M9 16v4M15 16v4" },
  hogar: { nombre: "Hogar", icono: "M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6" },
  moda: { nombre: "Moda", icono: "M8 3L2 7l3 4 2-1v11h10V10l2 1 3-4-6-4c-1 3-7 3-8 0z" },
  viajes: { nombre: "Viajes", icono: "M4 8h16v12H4zM9 8V4h6v4M9 12v4M15 12v4" },
  cupones: { nombre: "Cupones", icono: "M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zM14 6v2M14 11v2M14 16v2" },
  belleza: { nombre: "Belleza y salud", icono: "M12 21C5 16 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1C21 12 19 16 12 21z" },
  deporte: { nombre: "Deporte", icono: "M2 12h20M6 6v12M18 6v12M3 9v6M21 9v6" },
  bricolaje: { nombre: "Bricolaje", icono: "M4 4h12v5H4zM16 5l4 2M9 9v12h3V9" },
  juguetes: { nombre: "Juguetes", icono: "M4 9h16v11H4zM6 9V6h4v3M14 9V6h4v3" },
  otros: { nombre: "Otras", icono: "M4 12l8-8h8v8l-8 8zM16 8h.01" },
};

// Siempre en el menú; las demás solo aparecen cuando tienen ofertas.
export const FIJAS = ["tecnologia", "hogar", "moda", "viajes", "cupones"];

export const TIENDAS: Record<string, string> = { amazon: "Amazon", aliexpress: "AliExpress" };
