


Array.prototype.myFilter = function(callback, thisArg){
    let result = []
    for(let i=0; i<this.length; i++){
        console.log("callback",callback(this[i]))
        if(callback(this[i])){
            result.push(this[i]);
        };
    }
    console.log("result",result)
    return result
}


let arr = [1,2,3,4,5,6,7,8,9]

console.log(arr.myFilter((element)=> element%2 === 0))

