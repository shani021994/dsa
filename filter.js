

Array.prototype.myFilter = function(callback){

    if (!Array.isArray(this)) {
        throw new TypeError('myFilter is not a function');
    }
    let result = [];

    for(let i=0; i<this.length; i++){
        console.log("inside",callback(this[i]))
        if(callback(this[i])){
            result.push(this[i]);
        }
    }
    return result;
}




let arr = [1,2,3,4,5,6]

let results = arr.myFilter(num=> num%2===0)

console.log("results",results)