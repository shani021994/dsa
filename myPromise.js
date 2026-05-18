


const promise1 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('promise1 result')
    },1000)
})
const promise2 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('promise2 result')
    },100)
})
Promise.myAll = function(promiseArr){
    let result = [];
    let counter = 0;
    return new Promise((resolve,reject)=>{
        promiseArr.forEach((promise, index) => {
            promise.then((res)=>{
                counter++;
                result[index] = res;
                if(counter === promiseArr.length){
                    resolve(result)
                }
            }).catch((error)=>{
                reject(error)
            })
        });
    })  
}


Promise.myAll([promise1,promise2]).then((value)=>{
    console.log("value",value)
}).catch((error)=>{
    console.log(":error",error)
})
