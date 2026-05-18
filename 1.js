// Reverse the array

// function reverseArray(arr){
//     let rArr = [];
//     for(let i = arr.length-1; i>0 ;i--){
//         rArr.push(arr[i])
//     }
//     console.log("rArr",rArr)
//     return rArr;
// }
function reverseArrayOptimise(arr){
    let left = 0;
    let right = arr.length-1;
    while(left<right){
        [arr[left],arr[right]] = [arr[right],arr[left]]
        left++;
        right--;
    }
    console.log(arr)
    return arr;
}

reverseArrayOptimise([1,2,3,4,5,6,7,8])