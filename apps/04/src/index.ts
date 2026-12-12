
import { timed, timedLoaded } from "@aoc/utils";
import { pathToFileURL } from "url";   // put this with the other imports
import { readFile } from "fs/promises";


const validColours = "roygbv";

function isStrMatch(str1: string, str2: string): boolean {
  for (let i = 0; i < str1.length && i < str2.length; i++) {
    if (str1[i] !== str2[i] && str1[i] !== "?" && str2[i] == "?") {
      return false;
    }
  }
  return true;
}

function isCmdGood(barcode: string, cmd: string): boolean {
  return false;
}

function indexOfFirstColour(barcode: string): number {
  let i = 0;
  for (i = 0; i < barcode.length && barcode[i] == "?"; i++);
  if (i == barcode.length) {
    return -1;
  } else {
    return i;
  }
}

function getFirstGuess(barcode: string): string {
  let index = indexOfFirstColour(barcode);
  if (index < 0) {
    return validColours[0];
  }
  return barcode[index];
}

function mergeCodes(cmd: string, barcodeSegment: string): string {
  let mergedCmd = "";
  for (let i = 0; i < barcodeSegment.length; i++) {
    if (cmd[i] !== barcodeSegment[i] && cmd[i] !== "?" && barcodeSegment[i] !== "?") {
      return "";
    } else {
      if (cmd[i] !== "?") {
        mergedCmd += cmd[i];
      } else if (barcodeSegment[i] !== "?") {
        mergedCmd += barcodeSegment[i];
      } else {
        mergedCmd += "?";
      }
    }
  }
  return mergedCmd + cmd.slice(mergedCmd.length);
}

function prepFileContents01(fileContents: string): string[] {
  return fileContents.trim().split(/\r?\n/);
}
function prepFileContents02(fileContents: string): string[] {
  let result: string[] = [];
  result.push(fileContents.trim().split(/\r?\n/).join(""));
  return result;
}

function part0XGetMinInstructions(fileContents: string, prep: (fileContents: string) => string[]): number {
  let result = 0;
  const barcodes = prep(fileContents);//fileContents.trim().split(/\r?\n/);

  for (let barcode of barcodes) {
    let i = 1;
    let cmd = barcode[0];
    //console.log(`barcode - ${barcode}`);
    for (; i < barcode.length; i++) {
      cmd = barcode.slice(0, i);
      //console.log(`cmd test - ${cmd}`);
      let j = 0;
      for (; j < barcode.length; j += i) {
        let barcodeSegment = barcode.slice(j, j + i);
        let merged = mergeCodes(cmd, barcodeSegment);
        if (merged == "") {
          break;
        } else {
          cmd = merged; // update the cmd to remove any question marks if possible.
        }
      }
      if (j >= barcode.length) {
        break;
      }
    }
    //console.log(`returning ${i} cmd: ${cmd}`);
    result += i;
  }
  return result;
}

async function main() {

  const result1 = await timedLoaded(`Result for data/test.txt`, "data/test.txt", (fileContents: string) => part0XGetMinInstructions(fileContents, prepFileContents01));

  const result2 = await timedLoaded(`Result for data/input.txt`, "data/input.txt", (fileContents: string) => part0XGetMinInstructions(fileContents, prepFileContents01));

  //  const result2 = await timed(`Result for data/input.txt`, () => part01GetMinInstructions("data/input.txt"));
  const result3 = await timedLoaded(`Result for data/test2.txt`, "data/test2.txt", (fileContents: string) => part0XGetMinInstructions(fileContents, prepFileContents02));

  const result4 = await timedLoaded(`Result for data/input.txt`, "data/input.txt", (fileContents: string) => part0XGetMinInstructions(fileContents, prepFileContents02));

}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}