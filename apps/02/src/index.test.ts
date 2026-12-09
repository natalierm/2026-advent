import { describe, expect, it } from "vitest";
import { distanceToNextLetter } from "./index.js";

describe("hello, world", () => {
  it("says hello", () => {
    expect(`hello, ${"world"}`).toBe("hello, world");
  });
});

//distance between letters in the sequence roygbv.

const testData = [
  { start: "r", finish: "r", result: 6 },
  { start: "r", finish: "o", result: 1 },
  { start: "o", finish: "o", result: 6 },
  { start: "o", finish: "r", result: 5 },
  { start: "p", finish: "r", result: -1 },
  { start: "v", finish: "z", result: -1 }
];

describe("distanceToNextLetter", () => {

  for (let i = 0; i < testData.length; i++) {
    it(`distanceToNextLetter(${testData[i].start},${testData[i].finish}) is ${testData[i].result}`, () => {
      expect(distanceToNextLetter(testData[i].start, testData[i].finish)).toBe(testData[i].result);
    });
  }


});
