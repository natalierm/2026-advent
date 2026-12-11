import { timed } from "@aoc/utils";
import { pathToFileURL } from "url";   // put this with the other imports
import { readFile } from "fs/promises";

class ExpectedResult {
  constructor(public filename: string, public output: number) { }
}

const testCases = [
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



async function part01(filename: string): Promise<number> {
  let result = 0;
  const mapString = await readFile(filename, "utf-8");
  const treeMap = mapString.split(/\r?\n/);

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


async function part02(filename: string): Promise<number> {
  let result = 0;
  const mapString = await readFile(filename, "utf-8");
  const treeMap = mapString.split(/\r?\n/);

  return result;
}

async function main() {
  console.log("hello, world");
  for (const testCase of testCases) {
    const result = await timed(`Result for ${testCase.filename}`, () => part01(testCase.filename));
    if (result !== testCase.output) {
      console.log(`^ failed.  Expacted ${testCase.output} and got ${result}`);
    }
  }
  const result = await timed(`Result for data/input.txt`, () => part01("data/input.txt"));
}


if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}