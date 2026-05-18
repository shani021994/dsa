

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

  Object.prototype.myApply = function(applyObj, params){
    if (typeof this !== "function") {
        throw new Error(this + " is not a Function");
    }
    applyObj.tempFunc = this;
    const result = applyObj.tempFunc(...params);
    delete applyObj.tempFunc;
    return result;
  }

  console.log(object1.printName.myApply(object2, [11,22]))





  