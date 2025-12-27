let arr = [1,2,3,4,5];
let odd= [];
let even = [];
for(let ele of arr ){
    if(ele%2==0){
        even.push(ele)
    }
    else{
        odd.push(ele)
    }
    
}console.log("Count of even numbers are " +even.length)
console.log("count of odd number are " +odd.length)
