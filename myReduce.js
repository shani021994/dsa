

Array.prototype.myReduce = (callback, initialValue)=>{
    let acc = initialValue ?? this[0];
    for(let i=0; i<this.length; i++){
        acc = acc ? callback(acc, this[i]) : this[i]
    }
    return acc;

}


let arr = [1,2,3,4,5,6];

console.log(arr.myReduce((acc, element) => acc+element));







