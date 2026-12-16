import { readFile } from "fs/promises";

export async function timed<T>(label: string, fn: () => T | Promise<T>, once: boolean = true): Promise<T> {
  const iterations = once ? 1 : 5;
  let avg = 0;
  let result!: T;
  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    result = await fn();
    const duration = performance.now() - start;
    avg = avg + (duration - avg) / (i + 1);
  }
  console.log(`${label}: ${result} (${avg.toFixed(3)}ms)`);
  return result;
}


export async function timedLoaded<T>(label: string, filename: string, fn: (input: string) => T | Promise<T>, once: boolean = true): Promise<T> {
  const fileContents = await readFile(filename, "utf-8");

  return timed(label, () => fn(fileContents), once);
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
