function getMinDiff(arr, k) {
    arr.sort((a,b)=>(a-b));
    let maxDiff = arr[arr.length-1]-arr[0]; 
    let tempMax = arr[arr.length-1];
    let tempMin = arr[0];

    for (let i = 1; i < arr.length; i++) {
        tempMin = Math.min(arr[0]+k, arr[i]-k);
        tempMax = Math.max(arr[i-1]+k, arr[arr.length-1]-k)
        maxDiff = Math.min(maxDiff, tempMax-tempMin)
    }

    console.log(maxDiff)

}

getMinDiff([7, 4, 8, 8, 8, 9],6)