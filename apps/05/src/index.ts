
import { timed, timedLoaded } from "@aoc/utils";
import { pathToFileURL } from "url";   // put this with the other imports
//import { readFile } from "fs/promises";

// [A] or [B]
function appendAmount(amount: bigint): (current: bigint) => bigint {
  function localAppend(current: bigint): bigint {
    if (current >= 1000) {
      return current;
    }
    return current * BigInt(10) + amount;
  }
  return localAppend;
}

// [*A]
function multiplyAmount(amount: bigint): (current: bigint) => bigint {

  function localMultiply(current: bigint): bigint {
    if (current * amount > 9999) {
      return current;
    }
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
  if (current >= 4096) {
    return current;
  }
  return BigInt(current.toString(8));
}

//[bksp]
function removeAmount(current: bigint): bigint {
  return current / 10n;
}

type Command = (current: bigint) => bigint;



function loadCommands(fileContents: string): Array<(current: bigint) => bigint> {
  let buttons = fileContents.trim().split(/\s/);

  // parse all of the commands.
  let cmds = new Array<Command>;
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

  //console.log(`Found ${cmds.length} commands.`)
  return cmds;
}

function buildAmounts(cmds: Array<(current: bigint) => bigint>, enableLogging: boolean): Map<bigint, string> {
  const amounts = new Map<bigint, string>;
  // now build all of the numbers...
  // 1's
  for (let cmd of cmds) {
    const amt = cmd(0n);
    amounts.set(amt, "");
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
  return amounts;
}

function part01(fileContents: string): bigint {

  const cmds = loadCommands(fileContents);

  const amounts = buildAmounts(cmds, false);

  let result = 0n;

  for (let [key, _] of amounts) {
    result += key;
  }

  //console.log(`result: ${result}`);

  return result;
}


// global map of commands


const allNumbers = new Map<bigint, Command[]>(); // all of the numbers and the commands.
let cmds;

function performCommands(current: bigint) {

  // if (maxDepth <= 0) {
  //   console.log(`WARN: hit max depth for $current`);
  //   return;
  // }
  //console.log(`looking at ${current}`);

  let commands = allNumbers.get(current);
  if (commands == undefined) {
    console.log(`WARNING: Managed to hit an invalid number ${current}`);
    return;
  }

  if (commands.length < cmds.length) {
    //console.log(`Already looking at ${current}`);
    return;
  }

  let command;

  while ((command = commands?.pop()) != undefined) {

    let next = command(current);
    if (next >= 10000) {
      //console.log(`Next: ${next}`);
      continue;
    } else {
      //console.log(`Next: ${next}`);
      performCommands(next);
    }
  }
  //console.log(`commands for ${current} exhausted`);
}


function part02(fileContents: string): bigint {

  cmds = loadCommands(fileContents);

  for (let i = 0n; i < 10000n; i++) {
    allNumbers.set(i, cmds.slice());
  }

  performCommands(0n);
  let result = 0n;

  for (let i = 0n; i < 10000n; i++) {
    let commands = allNumbers.get(i);
    if (commands == undefined) {
      console.log(`WARN: command queue for ${i} undefined`);
    } else if (commands.length < cmds.length) {
      result += i;
    }
  }
  return result;
}


async function main() {

  const result1 = await timedLoaded(`Result for data/test.txt`, "data/test.txt", part01);

  const result2 = await timedLoaded(`Result for data/input.txt`, "data/input.txt", part01);

  const result3 = await timedLoaded(`Result for data/test.txt`, "data/test.txt", part02);
  const result4 = await timedLoaded(`Result for data/input.txt`, "data/input.txt", part02);

}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}