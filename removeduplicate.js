let arr = [11,33,44,55,66,77,77];
let duplicte = [];
for(let ele of arr){
    if(!duplicte.includes(ele)){
        duplicte.push(ele)
    }
}console.log(duplicte);