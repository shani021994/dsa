function firstNonRepeatingCharacter(s) {
    const frequencyMap = {};

    for (let key of s) {
        frequencyMap[key] = (frequencyMap[key] || 0) + 1;
    }

    for(let key in frequencyMap){
        if(frequencyMap[key] === 1){
            return key
        }
    }
    return null;  
}

let str = "swiss";
console.log(firstNonRepeatingCharacter(str));  
