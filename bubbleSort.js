function bubbleSort(arr) {
    let noswaps;
    for(let i=0; i<arr.length; i++){
        // noswaps = true;
        for(let j=0 ; j< arr.length - i -1; j++){
            console.log(arr,arr[j],arr[j+1])
            if(arr[j] > arr[j+1]){
                let temp = arr[j];
                arr[j] = arr[j+1]
                arr[j+1] = temp;
                // noswaps = false;
            }
        }
        // if(noswaps) break;
    }
    return arr
}

bubbleSort([1,2,3,4,5,6])