/** Clasificación pedagógica propia de GARMR; no sustituye CVSS. */
export function riesgo(puntaje: number): "critica" | "alta" | "media" | "baja" {
  if (!Number.isFinite(puntaje) || puntaje < 0 || puntaje > 10)
    throw new RangeError("Puntaje entre 0 y 10.");
  if (puntaje >= 9) return "critica";
  if (puntaje >= 7) return "alta";
  if (puntaje >= 4) return "media";
  return "baja";
}
