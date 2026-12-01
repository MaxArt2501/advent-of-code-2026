const ids = input.trim().split('\n');
const frequencies = {};
for (const id of ids) {
  frequencies[id] = (frequencies[id] ?? 0) + 1;
}
const sortedIds = Object.keys(frequencies).sort(
  (id1, id2) => frequencies[id2] - frequencies[id1]
);
console.log(sortedIds[0] * sortedIds[1] * sortedIds[2]);
console.log(sortedIds.at(-1) * sortedIds.at(-2) * sortedIds.at(-3));
