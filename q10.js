const arr=[-2,6,-8,-9,67];

const negCount= (arr)=>{
let count =0;
arr.find(item=>{
    if(item<0){
        count++;
    }
}

)

console.log(count)

}
console.log(negCount(arr))