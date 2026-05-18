// - [ ] Find the Union and Intersection of the two sorted arrays.


// function unionIntersection(arr1, arr2){
//     let unionArr = new Set();
//     let finalArr = [] 
//     for(let i =0; i<arr1.length; i++){
//         unionArr.add(arr1[i])
//     }
//     console.log("first",unionArr)
//     for(let j =0; j<arr2.length; j++){
//         unionArr.add(arr2[j])
//     }
//     for(let key of unionArr){
//         finalArr.push(key)
//     }
//     console.log("finalArr",finalArr)
// }
function unionIntersection(arr1, arr2) {
    let union = [];
    let i = 0, j = 0;

    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            union.push(arr1[i]);
            i++;
        } else if (arr1[i] > arr2[j]) {
            union.push(arr2[j]);
            j++;
        } else {
            union.push(arr1[i]);
            i++;
            j++;
        }
    }

    while (i < arr1.length) {
        union.push(arr1[i]);
        i++;
    }

    // Add remaining elements of arr2, if any
    while (j < arr2.length) {
        union.push(arr2[j]);
        j++;
    }
    console.log("union",union)
    return union;
}

 function findIntersection(arr1, arr2){
    let i = 0;
    let j = 0;
    let intersecArr =[];

    while(i<arr1.length && j<arr2.length){
        if(arr1[i]<arr2[j]){
            i++;
        }else if(arr1[i]>arr2[j]){
            j++
        }else{
            intersecArr.push(arr1[i]);
            i++;
            j++
        }
    }
    console.log("intersecArr",intersecArr)
 }
// Example usage:
let arr1 = [1, 3, 4, 5, 7];
let arr2 = [2, 3, 5, 6];


// unionIntersection([1,2,3,4,5,6,10],[6,7,8,9,10])
findIntersection([1,2,3,4,5,6,7],[6,7,8,9,10])