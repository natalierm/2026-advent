import { readFile } from "fs/promises";

export async function timed<T>(label: string, fn: () => T | Promise<T>): Promise<T> {
  const start = performance.now();
  const result = await fn();
  const duration = performance.now() - start;
  console.log(`${label}: ${result} (${duration.toFixed(3)}ms)`);
  return result;
}


export async function timedLoaded<T>(label: string, filename: string, fn: (input: string) => T | Promise<T>): Promise<T> {
  const fileContents = await readFile(filename, "utf-8");

  return timed(label, () => fn(fileContents));
}

export class ExpectedResult<T> {
  constructor(public filename: string, public output: T) { }
}

export async function timedLoadedChecked<T>(label: string, expectedResults: ExpectedResult<T>[], fn: (input: string) => T | Promise<T>) {
  let i = 0;
  for (let expected of expectedResults) {
    let result = await timedLoaded(`${label} ${expected.filename}, ${i}`, expected.filename, fn);
    if (result !== expected.output) {
      console.log(`^ invalid result.  God ${result}, expected ${expected.output}`)
    }
    i++;
  }
}
