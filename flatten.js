function flattenArray(arr) {
    let result = [];
  
    for (let item of arr) {
      if (Array.isArray(item)) {
        result = result.concat(flattenArray(item)); // recursive call
      } else {
        result.push(item);
      }
    }
  
    return result;
  }
  
  // Example
  const arr = [1, [2, [3, 4], 5], [6, 7], 8];
  
  console.log(flattenArray(arr));
  // Output: [1, 2, 3, 4, 5, 6, 7, 8]




  function flattenObject(obj, parentKey = "", result = {}) {
    for (let key in obj) {
      const newKey = parentKey ? `${parentKey}.${key}` : key;
  
      if (
        typeof obj[key] === "object" &&
        obj[key] !== null &&
        !Array.isArray(obj[key])
      ) {
        // Recursive call for nested objects
        flattenObject(obj[key], newKey, result);
      } else {
        result[newKey] = obj[key];
      }
    }
  
    return result;
  }
  
  // Example
  const data = {
    name: "John",
    address: {
      city: "New York",
      zip: {
        code: 10001,
        area: "Manhattan"
      }
    },
    age: 25
  };
  
  console.log(flattenObject(data));

   