// function binarySearch(arr, n){
//     let i = 0;
//     let j = arr.length;
//     let m ;
//     if(j>i){
//         m = Math.floor((i+j)/2)
//     }
//     if(arr[m] === n){
//         return `element found at ${m}`
//     }
//     if(arr[m]>n){
//         for(i=0; i<m; i++){
//             if(arr[i]===n) return i
//         }
//     }
//      if(arr[m]<n){
//         for(i=m+1; i<j; i++){
//             if(arr[i]===n) return i
//         }
//     }
    
// }

function binarySearch(arr,n,start=0, end = arr.length) {
    if(n<arr[start]) return -1
    let mid = Math.floor((start+end)/2)
    if(arr[mid]===n){
        return mid
    }
    if(arr[mid]>n){
        return binarySearch(arr,n,0,mid-1)
    }
    return binarySearch(arr,n , mid+1, arr.length)
    
}

binarySearch([1,2,3,4,5,6],0)