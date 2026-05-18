// function maxSubArray(arr,n) {
//     if(n>arr.length){
//         return null;
//     }
//     let sum1=0;
//     let sum=0;
//     for(let i=0; i<arr.length; i++){
//         for(let j=i; j<i+n; j++){
//             sum = sum+arr[j]
//         }
//         if(sum>sum1){
//             sum1 = sum;
//             sum=0;
//         }else{
//             sum=0;
//         }
//     }
//     return sum1;
// }

function  maxSubArray(arr,n) {
    if(arr.length === 0){
        return null;
    }
    let maxSum = 0;
    let tempSum = 0;

    for(let i=0; i<n; i++){
        maxSum = maxSum + arr[i]
    }
   
    tempSum = maxSum;
    console.log("maxSum",tempSum,maxSum)
    for(let j=n; j<arr.length; j++){
        tempSum = tempSum - arr[j-n] + arr[j];
        console.log(tempSum, maxSum)
        maxSum = Math.max(maxSum,tempSum);
    }
    return maxSum
}

console.log(maxSubArray([4,2,1,6,4,9,2,6],3))