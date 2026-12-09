import { pathToFileURL } from "url";   // put this with the other imports

async function main() {
  console.log("hello, world");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}