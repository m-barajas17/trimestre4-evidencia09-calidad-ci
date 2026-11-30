import { expect, it } from "vitest";
import { riesgo } from "./riesgo";
it("incluye 0 y 10", () => {
  expect(riesgo(0)).toBe("baja");
  expect(riesgo(10)).toBe("critica");
});
it("resuelve el límite 4", () => {
  expect(riesgo(3.9)).toBe("baja");
  expect(riesgo(4)).toBe("media");
});
it("resuelve el límite 7", () => {
  expect(riesgo(6.9)).toBe("media");
  expect(riesgo(7)).toBe("alta");
});
it("resuelve el límite 9", () => {
  expect(riesgo(8.9)).toBe("alta");
  expect(riesgo(9)).toBe("critica");
});
it("rechaza valores externos", () => {
  expect(() => riesgo(-1)).toThrow(RangeError);
  expect(() => riesgo(11)).toThrow(RangeError);
});
it("rechaza valores no finitos", () => {
  expect(() => riesgo(NaN)).toThrow(RangeError);
  expect(() => riesgo(Infinity)).toThrow(RangeError);
});
