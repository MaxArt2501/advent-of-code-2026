const width = input.indexOf('\n');
// Every line contains a list of the columns that contain a tree
const trees = input.trim().split('\n')
  .map((line) => Array.from(line.matchAll(/#/g), ({ index }) => index));

const findAllSquares = (row, column) => {
  return trees.flatMap((line, endRow) => {
    // For every line that's below the current one, we know where the trees on
    // the right should be
    const endColumn = column + endRow - row;
    // Check for the other 3 corners too
    return endRow > row && line.includes(column) && trees[row].includes(endColumn) && line.includes(endColumn)
      ? [[endRow, endColumn]] : []
  });
};

console.log(
  trees.flatMap((line, row) => line.flatMap((column) => findAllSquares(row, column))).length
);
