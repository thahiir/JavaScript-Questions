let arr = [120,34,32,45,3440.]
let largest = arr.reduce((max,curr) =>{return curr > max ? curr : max;},arr[0]);
console.log(largest);