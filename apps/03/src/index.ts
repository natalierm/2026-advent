import { timed } from "@aoc/utils";
import { pathToFileURL } from "url";   // put this with the other imports
import { readFile } from "fs/promises";

class ExpectedResult {
  constructor(public filename: string, public output: number) { }
}

const testCases1 = [
  new ExpectedResult("data/test1-1.txt", 1),
  new ExpectedResult("data/test1-2.txt", 1),
  new ExpectedResult("data/test1-3.txt", 1),
  new ExpectedResult("data/test1-4.txt", 1),
  new ExpectedResult("data/test1-5.txt", 2),
  new ExpectedResult("data/test1-6.txt", 2),
  new ExpectedResult("data/test1-7.txt", 2),
  new ExpectedResult("data/test1-8.txt", 2),
  new ExpectedResult("data/test1-9.txt", 5),
  new ExpectedResult("data/test1-10.txt", 30),
];

const testCases2 = [
  new ExpectedResult("data/test2-1.txt", 1),
  new ExpectedResult("data/test2-2.txt", 1),
  new ExpectedResult("data/test2-3.txt", 1),
  new ExpectedResult("data/test2-4.txt", 1),
  new ExpectedResult("data/test2-5.txt", 6),
  new ExpectedResult("data/test2-6.txt", 6),
  new ExpectedResult("data/test2-7.txt", 5),
  new ExpectedResult("data/test2-8.txt", 196)
]



async function part01(filename: string): Promise<number> {
  let result = 0;
  const mapString = await readFile(filename, "utf-8");
  const treeMap = mapString.trim().split(/\r?\n/);

  for (let northSouthIndex = 0; northSouthIndex < treeMap.length; northSouthIndex++) {
    for (let westEastIndex = 0; westEastIndex < treeMap[northSouthIndex].length; westEastIndex++) {
      if (treeMap[northSouthIndex][westEastIndex] == "#") {
        for (let nextHash = 1;
          westEastIndex + nextHash < treeMap[northSouthIndex].length && northSouthIndex + nextHash < treeMap.length;
          nextHash++) {
          if (treeMap[northSouthIndex][westEastIndex + nextHash] == "#" &&
            treeMap[northSouthIndex + nextHash][westEastIndex] == "#" &&
            treeMap[northSouthIndex + nextHash][westEastIndex + nextHash] == "#"
          ) {
            result++;
          }
        }
      }
    }
  }
  return result;
};

class Location {
  constructor(public south: number = 0, public east: number = 0) { }
}

function getSquarePositions(topCorner: Location, sideLength: number): Location[] {
  let result: Location[] = [];

  // console.log(`topCorner: ${topCorner.south}:${topCorner.east}, length: ${sideLength}`);

  for (let i = 0; i < sideLength; i++) {
    result.push(new Location(topCorner.south, topCorner.east + i));
    result.push(new Location(topCorner.south + i, topCorner.east + sideLength));
    result.push(new Location(topCorner.south + sideLength, topCorner.east + sideLength - i));
    result.push(new Location(topCorner.south + sideLength - i, topCorner.east));
  }

  //  console.log(result);

  return result;
}


async function part02(filename: string): Promise<number> {
  let result = 0;
  const mapString = await readFile(filename, "utf-8");
  const treeMap = mapString.trim().split(/\r?\n/);
  console.log(`Array Size: ${treeMap.length}, ${treeMap[0].length}`);

  for (let southerly = 0; southerly < treeMap.length; southerly++) {
    for (let easterly = 0; easterly < treeMap[southerly].length; easterly++) {
      for (let sideLength = 1; sideLength + easterly < treeMap[southerly].length && sideLength + southerly < treeMap.length; sideLength++) {
        const squareCnrPositions = getSquarePositions(new Location(southerly, easterly), sideLength);
        for (let sqrIndex = 0; sqrIndex < squareCnrPositions.length; sqrIndex += 4) {
          if (treeMap[squareCnrPositions[sqrIndex].south][squareCnrPositions[sqrIndex].east] == "#" &&
            treeMap[squareCnrPositions[sqrIndex + 1].south][squareCnrPositions[sqrIndex + 1].east] == "#" &&
            treeMap[squareCnrPositions[sqrIndex + 2].south][squareCnrPositions[sqrIndex + 2].east] == "#" &&
            treeMap[squareCnrPositions[sqrIndex + 3].south][squareCnrPositions[sqrIndex + 3].east] == "#") {
            result++;
          }
        }
      }
    }
  }

  return result;
}

async function main() {
  for (const testCase of testCases1) {
    const result = await timed(`Result for ${testCase.filename}`, () => part01(testCase.filename));
    if (result !== testCase.output) {
      console.log(`^ failed. Expected ${testCase.output} and got ${result}`);
    }
  }
  const result1 = await timed(`Result for data/input.txt`, () => part01("data/input.txt"));

  for (const testCase of testCases2) {
    const result = await timed(`Result for ${testCase.filename}`, () => part02(testCase.filename));
    if (result !== testCase.output) {
      console.log(`^ failed. Expected ${testCase.output} and got ${result}`);
    }
  }

  const result2 = await timed(`Result 2 for data/input.txt`, () => part02("data/input.txt"));
}


if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}