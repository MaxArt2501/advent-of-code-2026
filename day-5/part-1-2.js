const instructions = input.trim().slice(1, -1).split('] [');
const MAXIMUM_DIGITS = 4; // In part 2 it says the display shows at most 4 digits
const applyInstruction = (number, instruction) => {
  if (instruction.length === 1) {
    if (number === '0') return instruction;
    return number < 10 ** (MAXIMUM_DIGITS - 1) ? number + instruction : number;
  }
  if (instruction === 'oct') return number < (8 ** MAXIMUM_DIGITS) ? Number(number).toString(8) : number;
  if (instruction === 'bksp') return number.slice(0, -1) || '0';
  if (instruction[0] === '*') {
    const product = number * instruction.slice(1);
    return product < 10 ** MAXIMUM_DIGITS ? String(product) : number;
  }
  if (instruction[0] === '/') return String(Math.floor(number / instruction.slice(1)));
  return number.replaceAll(instruction[0], instruction.at(-1));
};

const pressButtons = (maxPresses) => {
  // '0' is always the starting number
  let alreadyGenerated = new Set(['0']);
  let lastGenerated = alreadyGenerated;
  for (let index = 0; index < maxPresses; index++) {
    const newlyGenerated = new Set();
    for (const number of lastGenerated) {
      for (const instruction of instructions) {
        const result = applyInstruction(number, instruction);
        if (!alreadyGenerated.has(result)) newlyGenerated.add(result);
      }
    }
    // We couldn't generate any new numbers
    if (newlyGenerated.size === 0) break;
    // Otherwise we store the newly generated numbers...
    alreadyGenerated = alreadyGenerated.union(newlyGenerated);
    // ... and start from them to generate new ones.
    lastGenerated = newlyGenerated;
  }
  return Array.from(alreadyGenerated, Number).reduce((sum, number) => sum + number);
};
console.log(pressButtons(3));
console.log(pressButtons(Infinity));
