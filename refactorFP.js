function same(arr1,arr2) {
    if(arr1.length !== arr2.length){
        return false;
    }
    let frequecyCounter1 = {};
    let frequecyCounter2 = {};

    for(let val of arr1){
        frequecyCounter1[val] = (frequecyCounter1[val] || 0 ) + 1
    }
     for(let val of arr2){
        frequecyCounter2[val] = (frequecyCounter2[val] || 0 ) +1
    }
    console.log(frequecyCounter1)
    for(let key in  frequecyCounter1){
        if(!(key ** 2 in frequecyCounter2)){
            return false;
        }
        if(frequecyCounter2[key ** 2] !== frequecyCounter1[key]){
            return false
        }
        
    }
    return true
    
    console.log(frequecyCounter1)
}
same([1,2,2],[4,1,4])

//done