let nums =[20,35,47,38];
let size = nums.length

function calcAVg(arr,size){
let sum =0;
for(let i=0; i<=size; i++){
     sum +=arr[i];
}

let avg=sum/size;
}
console.log(calcAVg(nums, size))