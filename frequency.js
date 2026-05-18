// function addUpTo(n) {
//     return n*(n+1)/2
// }
// let t1 = performance.now()
// addUpTo(100000000000)
// let t2 = performance.now()
// console.log("per",t2-t1)


function same(arr1, arr2){
    if(arr1.length !== arr2.length){
        return false
    }else{
        for(let i=0; i<arr1.length; i++){
            let correctIndex = arr2.indexOf(arr1[i] ** 2)
            if(correctIndex === -1){
                return false;
            }
        }
        return true;
    }
}

console.log(same([2,1,3],[1,4,5]));

//done