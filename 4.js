// function binarysort(arr) {
//     let coun0 = 0;
//     let coun1 = 0;
//     let coun2 = 0;

//     for(let i =0 ; i<arr.length; i++){
//         if(arr[i] ===0){
//             coun0++;
//         }else if(arr[i] === 1){
//             coun1++;
//         }else{
//             coun2++
//         }
//     }
//     let fArr = [];
//     while(coun0>0){
//         fArr.push(0);
//         coun0--;
//     }
//     while(coun1>0){
//         fArr.push(1);
//         coun1--;
//     }
//     while(coun2>0){
//         fArr.push(2);
//         coun2--;
//     }
//     console.log("arr",fArr)
// }
function binarysort(arr,subArr) {
    let low = 0;
    let mid = 0;
    let high = arr.length - 1;
    
    while (mid <= high) {
        if (arr[mid] === 0) {
            [arr[mid], arr[low]] = [arr[low], arr[mid]];
            low++;
            mid++;
        } else if (arr[mid] === 1) {
            mid++;
        } else {
            [arr[mid], arr[high]] = [arr[high], arr[mid]];
            high--;
        }
    }
    console.log("arr",arr)
    return arr;

      
   
    
}

binarysort([0,2,1,0,1,2,0,0,2,1,0,2,1,2,1,0,0],[0,1,2])