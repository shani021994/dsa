function naiveStringSearch(str, subStr) {
    if(subStr.length > str.length || str.length<1 || subStr.length<1){
        return 'wrong search'
    }
    let count = 0

    for (let i = 0; i < str.length; i++) {
      let str1 = str.slice(i,i+subStr.length);
        if(str1 === subStr){
            count++
        }
    }
    return count
}

naiveStringSearch('sdgomgfsomg', 'omg')