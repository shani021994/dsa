let name = {
    firstname: "shani",
    lastname: "Kumar"
}

let printName = function(city){
    return `my name is ${this.firstname} ${this.lastname}`
}

let myName = printName.bind(name);
// myName()
// console.log(myName());

// Function.prototype.myBind = function(...args){
//     let obj = this;
//     let params = args.slice(1);
//     console.log("params",params)
//     return function(){
//         obj.call(args[0],params)
//     }
// }


// let myName2 = printName.myBind(name, "dehradhoon")

// myName2();


Object.prototype.myBind = function(bindObj, ...params) {
    if (typeof this !== "function") {
      throw new Error(this + " is not a Function");
    }
    const self = this;
  
    return function(...args) {
      console.log("mm",args,params)
      return self.apply(bindObj, [...params, ...args]);
    };
  };
  
  let object1 = {
    name: "Vivek",
    surname: "moradiya",
    printName: function(age, city) {
      return this.name + " " + this.surname + " " + age + " " + city;
    }
  };
  
  let object2 = {
    name: "Amy",
    surname: "Patel"
  };
  
  let boundFunction = object1.printName.myBind(object2, 22, "Morbi");
  console.log(boundFunction());








//   let object1 = {
//     printName:function(val,val2,val3){
//         return ` I am ${this.fname} ${this.lname} ${val} ${val2} ${val3}`
//     }
// }
// object2 = {
//     fname:"shani",
//     lname:"kumar",
// }

Object.prototype.myBind = function(obj, ...params){
    let fn = this;
    return function(...args){
        obj.tempFunc = fn;
        let result = obj.tempFunc(...params,...args);
        delete obj.tempFunc
        return result
        // return fn.apply(obj,[...params,...args])
    }
}

// let bindMethod = object1.printName.myBind(object2, "22", "44")
// console.log(bindMethod(55))









