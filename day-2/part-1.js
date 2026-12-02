const colors = 'roygbv'.split('');
// This maps the distance from a color (first letter of the keys) to another (second letter)
// We need it to be the positive modulo of their positions in the pattern; and 6 when the
// colors are the same.
const distanceMap = Object.fromEntries(
  colors.flatMap((before, indexBefore) =>
    colors.map((after, indexAfter) => [before + after, (indexAfter - indexBefore + 6) % 6 || 6])
  )
);
console.log(input.trim().split('').reduce(
  (total, color, index, list) => total + distanceMap[(list[index - 1] ?? 'r') + color],
  0
));
