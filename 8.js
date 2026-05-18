// find Largest sum contiguous Subarray 

function largestSum(arr){

    let maxEndingHere = 0;
    let maxSoFar = 0; 

    for (let i = 1; i < arr.length; i++) {
        maxEndingHere = Math.max(arr[i], maxEndingHere + arr[i]);
        maxSoFar = Math.max(maxSoFar, maxEndingHere);
    }
    console.log(maxSoFar)
    return maxSoFar;
}

largestSum([-2, 1, -3, 4, -1, 2, 1, -5, 4])