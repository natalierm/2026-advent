import { describe, expect, it } from "vitest";
import { convertToOct } from "./index.js";

const testData = [
  { dec: 100n, oct: 144n },
  { dec: 82n, oct: 122n },
  { dec: 1052n, oct: 2034n }
];

describe("canConvertToOctal", () => {
  for (let test of testData) {
    it(`convertToOct(${test.dec}) is ${test.oct}`, () => {
      expect(convertToOct(test.dec)).toBe(test.oct);
    });
  }
});