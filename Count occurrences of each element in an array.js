let arr = [77,1,1,2,1,2,3,4,4,5,77,88];
const count = arr.reduce((acc,val) => {
    acc[val] = (acc[val] || 0) + 1;
    return acc;
},{});
console.log(count);