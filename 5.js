// - [ ] Move all the negative elements to one side of the array 

function test5(arr){
let low = 0;
let high = arr.length-1;

// while(low<=high){
//     if(arr[low]>0 && arr[high]<0 ){
//         [arr[low],arr[high]] = [arr[high],arr[low]]
//         low ++;
//         high--;
//     }else if(arr[low]>0 && arr[high]>0){
//         high--;
//     }else if(arr[low]<0 && arr[high]<0){
//         low++;
//     }
//     else{
//         low++;
//         high--;
//     }
// }

while (low <= high) {
    if (arr[low] < 0) {
        low++;
    } else if (arr[high] >= 0) {
        high--;
    } else {
        [arr[low], arr[high]] = [arr[high], arr[low]];
        low++;
        high--;
    }
}

console.log("arr",arr)
    return arr;
}

test5([2,4,-1,2,-4,11,-3,-44,23,10,-99,33,-1,32,-40,-60,-15])