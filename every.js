


Array.prototype.myEvery = function(callback, thisArg){
    if(this === null){
        return  "do not pass empty array"
    }

    if(typeof callback !== 'function'){
        return `callback is not a function`
    }
    for (var i = 0; i < this.length; i++) {
        var result =  callback(this[i])
          if (!result) {
            return false;  
          }
      }

  return result;
   
}


let arr = [1,2,3,4,5,6,7,8,9];
console.log(arr.myEvery((element)=> element<8))