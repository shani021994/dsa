function checkPal(s, low, high) {
    while (low < high) {
        if (s[low] !== s[high])
            return false;
        low++;
        high--;
    }
    return true;
}

function longestPalSubstr(s) {
    const n = s.length;    
    let maxLen = 1;
    let start = 0;

    for (let i = 0; i < n; i++) {
        for (let j = i; j < n; j++) {
            if (checkPal(s, i, j) && (j - i + 1) > maxLen) {
                start = i;
                maxLen = j - i + 1;
            }
        }
    }

    return s.substring(start, start + maxLen);
}

// const s = "forgeeksskeegfor";
const s = "forgreerk";
console.log(longestPalSubstr(s))