const promise1 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('promise1 result')
    },1000)
})
const promise2 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        reject('promise2 result')
    },100)
})
Promise.mySettle = function(promiseArr){
let result = [];
let counter = 0;
    return new Promise((resolve,reject)=>{
        promiseArr.forEach(element => {
            element.then((res)=>{
                counter++
                result.push({status:"fullfilled", value:res})
                if(counter === promiseArr.length){
                    resolve(result)
                }
            }).catch((err)=>{
                counter++;
                result.push({status:"failed", value:err})
                if(counter === promiseArr.length){
                    reject(result)
                }
            })
        });
    })
}

Promise.mySettle([promise1,promise2]).then((res)=>{
    console.log(res);
})


