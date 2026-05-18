//- [ ] Write a program to cyclically rotate an array by one.

function rotateArray(arr,k){
//  while(k>0){
//     let shitedelement = arr.shift();
//     arr.push(shitedelement);
//     k--;
//  }

while(k>0){
    let lastElement = arr[0];
    for(let i =0; i<arr.length; i++){
        arr[i] = arr[i+1];
    }
    arr[arr.length-1] = lastElement;
    k--;
}


 console.log(arr)
}

rotateArray([1,2,3,4,5,6,7,8,9],2)