Array.prototype.myMap = function(callback,context) {
    if (!Array.isArray(this)) {
        throw new TypeError('myMap is not a function');
    }
    const result = [];
    

    for (let i = 0; i < this.length; i++) {
        // result.push(callback(this[i], i, this));
        result.push(callback.call(context, this[i], i, this));
    }
    return result;
};

let context = {
    multiplier: 7,
    offset: 10
  };

// Example usage:
const numbers = [1, 2, 3, 4];
let newArr = numbers.myMap(function(value) {
    return value * this.multiplier + this.offset;
  }, context);
// const squaredNumbers = numbers.myMap(num => num * num);

console.log(newArr);  
