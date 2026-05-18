
let arr = [1, 2, 2, 3, 4, 4, 4, 5, 5, 5, 6, 6, 7];

function freq(arr){
    
    let obj = {};
    
    for(let i=0;i<arr.length; i++){
        obj[arr[i]] = obj[arr[i]] ? obj[arr[i]]+1 : 1
    }
    
    let filterArr = arr.filter((ele)=> obj[ele] ===1)
    console.log(filterArr)
    
}

freq(arr)


// function flatten(arr) {
//     const result = [];
  
//     for (let el of arr) {
//       if (Array.isArray(el)) {
//         result.push(...flatten(el));
//       } else {
//         result.push(el);
//       }
//     }
  
//     return result;
//   }


function flattenObject(obj, parentKey = "", result = {}) {
    for (let key in obj) {
      const newKey = parentKey ? `${parentKey}.${key}` : key;
  
      if (
        typeof obj[key] === "object" &&
        obj[key] !== null &&
        !Array.isArray(obj[key])
      ) {
        flattenObject(obj[key], newKey, result);
      } else {
        result[newKey] = obj[key];
      }
    }
    return result;
  }
  
  const flattened = flattenObject(obj);
  console.log(flattened);

