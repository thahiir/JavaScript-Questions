let arr1 = [1,2,3,4,5,6];
let arr2 = [2,3,5,7,8];
let mergerdarr= arr1.concat(arr2);
let unique = [...new Set(mergerdarr)];
console.log(unique);
