let arr = [1, 2, 3, 4, 5, 6, 7];

const second = [...new Set(arr)]
  .sort((a, b) => b - a)[1] ?? null;

console.log(second); 