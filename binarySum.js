
let sumBinary =  function(a){
    let sum1 
    return function(b){
        if(b){
             sum1 = parseInt(a,2) + parseInt(b,2)
            return sumBinary(sum1.toString(2))
        }
        return a.toString(2)
    }
}

console.log(sumBinary("11001")("11011")())


