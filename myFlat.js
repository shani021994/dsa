


let arr = [1,2,3,4,[[5,6]]]


Array.prototype.myFlat = function(depth){
        let result = []
        if(!Array.isArray(this)){
            return 'give right inputs'
        }

    this.forEach((el)=>{
        if(Array.isArray(el) && depth>0){
            console.log("innn",...el.myFlat(depth-1))
            result.push(...el.myFlat(depth-1))
        }else{
            result.push(el)
        }
    })
    return result

}

console.log(arr.myFlat(1))

// console.log(arr.flat(2))



