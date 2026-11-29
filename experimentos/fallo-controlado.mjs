// Experimento deliberado. No forma parte de npm test.
import test from "node:test";
import assert from "node:assert/strict";
import { prioridad } from "../src/prioridad.mjs";

test("fallo previsto: confundir el límite de 3 días", () => {
  assert.equal(prioridad(3), "urgente");
});
