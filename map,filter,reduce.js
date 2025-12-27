let arr = [1,2,3,4,5]
let square = arr.map(num => num *num);
console.log(square);
let even = arr.filter(num => num%2==0)
console.log(even)
let total = arr.reduce((sum,number)=>sum + number,0)
console.log(total);
