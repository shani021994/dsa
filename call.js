let object1 = {
    name: "shani",
    surname: "kumar",
    printName: function(age) {
      return this.name + " " + this.surname + " " + age;
    }
  };
  
  let object2 = {
    name: "sahil",
    surname: "sharma"
  };

  Object.prototype.mycall  = function(callObj, ...args){
    if (typeof this !== "function") {
        throw new Error(this + " is not a Function");
      }
    callObj.tempFunction  = this;
    const result = callObj.tempFunction(...args);
    delete callObj.tempFunction;
    return result
  }
  console.log(object1.printName.mycall(object2,11))
