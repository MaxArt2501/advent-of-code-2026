const width = input.indexOf('\n');
const trees = input.trim().split('\n')
  .map((line) => Array.from(line.matchAll(/#/g), ({ index }) => index));

const findAllRotatedSquares = (row, column) => {
  return trees.flatMap((line, endColumnRow) => {
    // We check for all the trees below and on the right of the current one:
    // that should be the next corner. The others are computed using the
    // row and column differences
    const rowDiff = endColumnRow - row;
    if (endColumnRow < row || rowDiff > column) return [];
    const possibleEndColumns = line.filter(endColumn => endColumn > column && endColumnRow + endColumn - column < width);
    // Two nested iterations, but it's fast enough
    return possibleEndColumns.flatMap(endColumn => {
      const columnDiff = endColumn - column;
      const endEndRow = endColumnRow + columnDiff;
      const endEndColumn = endColumn - rowDiff;
      const endStartRow = row + columnDiff;
      const endStartColumn = column - rowDiff;
      return trees[endEndRow].includes(endEndColumn) && trees[endStartRow].includes(endStartColumn)
        ? [[endEndRow, endEndColumn]] : [];
    });
  });
};

console.log(
  trees.flatMap((line, row) => line.flatMap((column) => findAllRotatedSquares(row, column))).length
);
