


Array.prototype.myForEach = function(callback, args){

    for(let i=0; i<this.length; i++){
        //  callback(this[i],i,this)
    }
}

let arr = [1,2,3,4,5,6,7,8]


function printArr(item ,i,arr){
    console.log("item",item,i,arr)
}

arr.myForEach(printArr)


