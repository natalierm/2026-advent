
import { timed, timedLoaded } from "@aoc/utils";
import { pathToFileURL } from "url";   // put this with the other imports
//import { readFile } from "fs/promises";

// [A] or [B]
function appendAmount(amount: bigint): (current: bigint) => bigint {
  function localAppend(current: bigint): bigint {
    return current * BigInt(10) + amount;
  }
  return localAppend;
}

// [*A]
function multiplyAmount(amount: bigint): (current: bigint) => bigint {

  function localMultiply(current: bigint): bigint {
    return current * amount
  }

  return localMultiply;
}

// function divideAmount(current: bigint, amount: bigint): bigint {
//   return current / amount;
//}

// [/A]
function divideAmount(amount: bigint): (current: bigint) => bigint {
  function localDivide(current: bigint): bigint {
    return current / amount;
  }
  return localDivide;
}

//[A->B]
function replaceNumber(original: string, replacement: string): (current: bigint) => bigint {
  function localReplaceNumber(current: bigint): bigint {
    let number = String(current);
    return BigInt(number.replaceAll(original, replacement));
  }

  return localReplaceNumber;
}

//[oct]
export function convertToOct(current: bigint): bigint {
  return BigInt(current.toString(8));
}

//[bksp]
function removeAmount(current: bigint): bigint {
  return current / 10n;
}


function part01(fileContents: string): number {
  let buttons = fileContents.trim().split(/\s/);

  // parse all of the commands.
  let cmds = new Array<(current: bigint) => bigint>;
  for (let button of buttons) {
    let cmd = button.slice(1, -1);

    if (cmd[0] == "/") {
      cmds.push(divideAmount(BigInt(cmd[1])));
    } else if (cmd[0] == "*") {
      cmds.push(multiplyAmount(BigInt(cmd[1])));
    } else if (cmd == "oct") {
      cmds.push(convertToOct);
    } else if (cmd == "bksp") {
      cmds.push(removeAmount);
    } else if (cmd[1] == "-") {
      cmds.push(replaceNumber(cmd[0], cmd[3]));
    } else {
      cmds.push(appendAmount(BigInt(cmd)));
    }
  }

  console.log(`Found ${cmds.length} commands.`)

  const amounts = new Map<bigint, string>;

  // now build all of the numbers...
  // 1's
  for (let cmd of cmds) {
    amounts.set(cmd(0n), "");
  }

  // 2's
  for (let cmd1 of cmds) {
    for (let cmd2 of cmds) {
      let localResult = cmd2(cmd1(0n));
      //      console.log(`amount: ${localResult}`)
      amounts.set(localResult, "");
    }
  }

  //3's
  for (let cmd1 of cmds) {
    for (let cmd2 of cmds) {
      for (let cmd3 of cmds) {
        amounts.set(cmd3(cmd2(cmd1(0n))), "");
      }
    }
  }

  let result = 0n;

  for (let [key, _] of amounts) {
    result += key;
  }

  console.log(`result: ${result}`);

  return 0;
}



async function main() {

  const result1 = await timedLoaded(`Result for data/test.txt`, "data/test.txt", part01);

  const result2 = await timedLoaded(`Result for data/input.txt`, "data/input.txt", part01);

}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}