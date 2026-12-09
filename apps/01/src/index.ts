import { readFile } from "fs/promises";

async function IdFrequency(fileOfIds: string): Promise<[number, number][]> {
  const result: number[] = [];
  const data = await readFile(fileOfIds, "utf-8");
  const lines = data.split("\n");

  for (const line of lines) {
    if (line.trim() !== "") {
      var num = Number(line);
      if (!result[num]) {
        result[num] = 1;
      } else {
        result[num] = result[num] + 1;
      }
    }
  }

  const results: [number, number][] = [];


  for (const [index, count] of result.entries()) {
    if (count === undefined) continue;
    results.push([index, count]);
  }

  results.sort((a, b) => b[1] - a[1]);

  return results;

}

const productOfIds = (ids: [number, number][]) =>
  ids.reduce((acc, [id]) => acc * id, 1);

async function part01(file: string): Promise<number> {
  const commonIds = await IdFrequency(file);
  return productOfIds(commonIds.slice(0, 3));
}

async function part02(file: string): Promise<number> {
  const commonIds = await IdFrequency(file);
  return productOfIds(commonIds.slice(-3));
}

async function timed(label: string, fn: () => Promise<number>) {
  const start = performance.now();
  const result = await fn();
  const duration = performance.now() - start;
  console.log(`${label}: ${result} (${duration.toFixed(3)}ms)`);
}

const main = async () => {
  await timed("Test Result 01", () => part01("data/test.txt"));
  await timed("Test Result 02", () => part02("data/test.txt"));
  await timed("Result 01", () => part01("data/1.txt"));
  await timed("Result 02", () => part02("data/1.txt"));
};

main();
