/**
 * Clasifica una demora en días enteros no negativos.
 * @param {number} dias
 * @returns {"urgente" | "normal"}
 */
export function prioridad(dias) {
  if (!Number.isInteger(dias) || dias < 0) {
    throw new RangeError("Use días enteros no negativos.");
  }
  return dias <= 2 ? "urgente" : "normal";
}
