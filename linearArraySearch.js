function linearArraySearch(arr,n) {

    for(let i =0; i<arr.length; i++){
        if(arr[i]===n){
            return `element found at ${i} index`
        }
    }
    return "Not found"
    
}

linearArraySearch([1,2,3,4,5,6,7,8],6)