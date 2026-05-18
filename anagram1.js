
//Done

function validAnagram(str1, str2){
    if(str1.length !== str2.length){
        return false
    }
    let counter = {};
   for(let letters of str1){
       counter[letters] = counter[letters] ? counter[letters] + 1 : 1
   }
   for(let items of str2){
       if(!counter[items]){
           return false
       }
       counter[items] -=1;
   }
   return true;
}

validAnagram("awsa",'sawa');

