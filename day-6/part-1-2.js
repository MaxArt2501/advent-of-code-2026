const connections = new Map();
for (const line of input.trim().split('\n')) {
  const [start, ends] = line.split('-');
  for (const end of ends.split(',')) {
    // Map.prototype.getOrInsert is pretty new, and does what you imagine it does:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsert
    connections.getOrInsert(start, []).push(end);
    connections.getOrInsert(end, []).push(start);
  }
}
// It should be 41. Or an odd number, at least.
const size = connections.size ** 0.5;
// We just need one corner light, i.e. a light that's connected to only two other lights
// And yes, now you can call .find directly on an iterator, without converting it to an array:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/find
const corner = connections.keys().find(id => connections.get(id).length === 2);
const alreadyPlaced = new Set([corner]);
const grid = Array.from({ length: size }, _ => Array(size));
grid[0][0] = corner;
for (let diagonal = 1; diagonal < size * 2 - 1; diagonal++) {
  for (let row = Math.max(0, diagonal + 1 - size); row <= Math.min(diagonal, size - 1); row++) {
    const column = diagonal - row;
    let id;
    // Connected lights from the light on the left. This is not null if column > 0
    const connsLeft = connections.get(grid[row][column - 1]);
    if (row) {
      // Connected lights from the light above
      const connsAbove = connections.get(grid[row - 1][column]);
      if (column) {
        id = connsLeft.find(id => !alreadyPlaced.has(id) && connsAbove.includes(id));
      } else {
        id = connsAbove.find(id => !alreadyPlaced.has(id) && connections.get(id).length < 4);
      }
    } else {
      // If row is 0, then column isn't, so connsLeft is defined
      id = connsLeft.find(id => !alreadyPlaced.has(id) && connections.get(id).length < 4);
    }
    // We should always have x here
    grid[row][column] = id;
    alreadyPlaced.add(id);
  }
}
console.log(grid[size >> 1][size >> 1]);

// Iterator.zip is even newer, and it's basically matrix transposition:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/zip
const transpose = matrix => Array.from(Iterator.zip(matrix));
// If you reverse the rows of a transposed matrix, you've basically rotated the
// matrix 90 degrees counterclockwise.
const rotate = matrix => transpose(matrix).reverse();

const id1Coords = [47, 30];
// Once the light 1 has been found, 2 and 3 will be found adding these differences
// to the coordinates
const idChecks = [[-18, 29], [9, 5]];
const findId = (grid, id) => {
  for (let row = 0; row < grid.length; row++) {
    const column = grid[row].indexOf(id);
    if (column >= 0) return [row, column];
  }
};
const checkIds = transformedGrid => {
  const [row, column] = findId(transformedGrid, '1');
  const result = idChecks.every(([rowDiff, colDiff], index) => transformedGrid[row + rowDiff]?.[column + colDiff] === String(index + 2));
  if (result) {
    const rowDiff = id1Coords[0] - row;
    const colDiff = id1Coords[1] - column;
    const coords2026 = findId(transformedGrid, '2026');
    console.log(coords2026[0] + rowDiff, coords2026[1] + colDiff);
  }
  return result;
};
for (let rotation = 0, transformedGrid = grid; rotation < 4; rotation++) {
  if (checkIds(transformedGrid)) break;
  if (checkIds(transpose(transformedGrid))) break;
  transformedGrid = rotate(transformedGrid);
}
