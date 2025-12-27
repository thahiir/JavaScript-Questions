let array1 = [12,23,22,7]
let l1 = 0
for(let largest of array1){
    if(largest>l1){
        l1=largest
    }
}
console.log(l1);

let min = array1[0];
for(let i =1;i<array1.length;i++){
    if(array1[i]<min){
        min=array1[i]
    }
}console.log(min)

function sumofelemnents(){
    let sum = 0
    for(let add of array1){
        sum=sum+add
    }
console.log(sum)
}sumofelemnents()

