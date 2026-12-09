export async function timed<T>(label: string, fn: () => T | Promise<T>): Promise<T> {
  const start = performance.now();
  const result = await fn();
  const duration = performance.now() - start;
  console.log(`${label}: ${result} (${duration.toFixed(3)}ms)`);
  return result;
}
