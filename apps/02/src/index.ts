import { readFile } from "fs/promises";
import { timed } from "@aoc/utils";
import { pathToFileURL } from "url";   // put this with the other imports


export function distanceToNextLetter(currentLetter: string, nextLetter: string): number {
  const sequence = "roygbv";

  if (sequence.indexOf(currentLetter) < 0 || sequence.indexOf(nextLetter) < 0) {
    return -1;
  }

  if (currentLetter === nextLetter) {
    return sequence.length;
  } else {
    var i = 0;
    var start;
    for (; sequence[i] !== currentLetter; i++);
    start = i;
    for (; sequence[i % sequence.length] !== nextLetter; i++);
    return i - start;
  }

  // not found
  return -1;

}

function calculateDistanceTraveled(instructions: string, startChar: string): number {
  let currentWaypoint = startChar;
  let totalDistanceTraveled = 0;

  for (let i = 0; i < instructions.length; i++) {
    let distanceTraveled = distanceToNextLetter(currentWaypoint, instructions[i]);
    if (distanceTraveled < 0) {
      continue;
    }
    totalDistanceTraveled += distanceTraveled;
    currentWaypoint = instructions[i];
  }

  return totalDistanceTraveled;

}

async function part01(instructionFile: string, startChar: string): Promise<number> {
  const instructions = await readFile(instructionFile, "utf-8");
  return calculateDistanceTraveled(instructions, startChar);
}


async function part02(instructionFile: string, startChar: string): Promise<number> {
  const desiredOrder = "rvbgyo";
  let instructions = await readFile(instructionFile, "utf-8");
  let sortedInstructions = String([...instructions].sort((a, b) => desiredOrder.indexOf(a) - desiredOrder.indexOf(b)));

  return calculateDistanceTraveled(sortedInstructions, startChar);

}


async function main() {
  await timed("Test Result 01", () => part01("data/test.txt", "r"));
  await timed("Test Result 02", () => part01("data/test2.txt", "r"));
  await timed("Test Result 03", () => part01("data/test3.txt", "r"));
  await timed("Test Result 04", () => part01("data/test4.txt", "r"));
  await timed("Result 01", () => part01("data/input.txt", "r"));

  await timed("Test Result part 2 01", () => part02("data/test2-1.txt", "r"));
  await timed("Test Result part 2 02", () => part02("data/test2-2.txt", "r"));
  await timed("Test Result part 2 03", () => part02("data/test2-3.txt", "r"));
  await timed("Test Result part 2 04", () => part02("data/test2-4.txt", "r"));
  await timed("Result 02", () => part02("data/input.txt", "r"));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}


