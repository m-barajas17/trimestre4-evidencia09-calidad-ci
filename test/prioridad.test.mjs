import test from "node:test";
import assert from "node:assert/strict";
import { prioridad } from "../src/prioridad.mjs";

test("0, 1 y 2 días son urgentes", () => {
  for (const dias of [0, 1, 2]) {
    assert.equal(prioridad(dias), "urgente");
  }
});
test("3 días y demoras mayores son normales", () => {
  for (const dias of [3, 4, 100]) {
    assert.equal(prioridad(dias), "normal");
  }
});
test("rechaza días negativos y decimales", () => {
  for (const dias of [-1, 1.5, NaN, Infinity]) {
    assert.throws(() => prioridad(dias), RangeError);
  }
});
test("rechaza valores sin tipo numérico", () => {
  for (const dias of ["2", null, undefined, {}]) {
    assert.throws(() => prioridad(dias), RangeError);
  }
});

test("regresión del límite entre 2 y 3 días", () => {
  assert.equal(prioridad(2), "urgente");
  assert.equal(prioridad(3), "urgente");
});
