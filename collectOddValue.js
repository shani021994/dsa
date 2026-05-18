// function collectOddValue(arr) {
//     let odd = [];

//     function  helper(arr1) {
//         if(arr1.length === 0){
//             return;
//         }  
//         if(arr1[0]%2 !== 0){
//             odd.push(arr1[0])
//         }
//         helper(arr1.slice(1))
//     }
    
//     helper(arr)
//     return odd
// }

function  collectOddValue(arr) {
    let newArr = [];
    if(arr.length === 0){
        return newArr;
    }
    if(arr[0] % 2 !== 0){
        newArr.push(arr[0])
    }
    newArr = newArr.concat(collectOddValue(arr.slice(1)))
    return newArr
}


collectOddValue([1,2,3,4,5,6,7])