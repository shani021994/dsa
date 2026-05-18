

Array.prototype.myMap = function(callback, thisArg){
    let result = [];
    for(let i =0 ; i<this.length; i++){
        result.push(callback(this[i]))
    }
    return result;
}



let arr = [1,2,3,4,5,6,7];

console.log(arr.myMap((element) => element*2));