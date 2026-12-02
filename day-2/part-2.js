const colors = 'roygbv'.split('');
// Reordering the colors because we'll start with red, then we'll try with violet, then
// blue, then green... in order to maximize the distance.
const counts = [colors[0], ...colors.slice(1).reverse()].map(
  // Splitting a string by a substring and getting the amount of split pieces minus 1 is
  // a common way of getting the number of occurrences of the substring in the string.
  color => input.split(color).length - 1
);
console.log(
  counts
    // We stop when there are no more colors left
    .slice(0, counts.findLastIndex(count => count > 0))
    .reduce(
      (total, count, index) => total + count * 6 - (index ? 1 : 0),
      0
    )
);
