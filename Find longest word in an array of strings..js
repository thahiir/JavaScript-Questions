let arr = ["hai",'welcome','thumbail'];
let largest = "";
for (let word of arr){
    if(word.length>largest.length){
        largest=word;
    }
}
console.log(largest);