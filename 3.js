function KthMinMax(arr,k) {
    for (let i = 0; i < arr.length; i++) {
        for(let j = i+1; j< arr.length; j++){
            if(arr[i]<arr[j]){
                let temp = arr[j];
                arr[j] = arr[i];
                arr[i] = temp;
            }
        }
    }
    console.log("max",arr[k-1])
    console.log("min",arr[arr.length-(k)])
}

KthMinMax([1,2,3,4,5,6,7,8,12,44,21,43],3)
