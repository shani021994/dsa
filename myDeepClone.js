


function deepCopy(value){
    if(["string", "number", "boolean"].includes(typeof value)){
        return value;
    }else if(Array.isArray(value)){
        return value.map((el)=> deepCopy(el))
    }else{
        return Object.keys(value).reduce((acc,key)=>{
            acc[key] = deepCopy(value[key]);
            return acc
        },{});
    }
}

let obj = {
    a:{
        b:{
            c:"sfs"
        }
    }
}

let obj2 = deepCopy(obj);
obj2.a.b = null;



console.log(obj2);
console.log(obj);


