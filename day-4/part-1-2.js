// We split the barcode into chunks of given length, and see if we cen use a
// pattern with that length
const isSplittingPossible = (barcode, length) => {
  // We keep track of the constrained colors
  const colors = Array(length);
  for (let start = 0; start < barcode.length; start += length) {
    const chunk = barcode.substr(start, length);
    for (let index = 0; index < chunk.length; index++) {
      const color = chunk[index];
      // If we have a color in this position...
      if (color !== '?') {
        // ... but it's not equal to a previously constrained color in this
        // position, then this splitting is not possible.
        if (colors[index] && color !== colors[index]) return false;
        // Otherwise, we fix the color in this position.
        colors[index] = color;
      }
    }
  }
  return true;
};

const getMinimumInstructions = (barcode) => {
  for (let length = 1; length < barcode.length; length++) {
    if (isSplittingPossible(barcode, length)) return length;
  }
  // At worst, a sequence as long as the barcode will do the trick
  return barcode.length;
};

const barcodes = input.trim().split('\n');
console.log(
  barcodes.reduce(
    (total, barcode) => total + getMinimumInstructions(barcode),
    0,
  ),
);
console.log(getMinimumInstructions(input.replaceAll('\n', '')));
