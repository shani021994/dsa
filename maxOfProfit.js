



function maxProfit(arr) {
    let profit = 0;

    for(let i=0; i<arr.length; i++){
        if(arr[i]<arr[i+1]){
            profit += arr[i+1] - arr[i];
        }

    }
    return profit;
}


let prices = [7, 1, 5, 3, 6, 4]; // Example input
console.log( maxProfit(prices));




