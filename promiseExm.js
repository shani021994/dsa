
// Pausing a function
// function pause(ms) {
//     return new Promise(resolve => setTimeout(resolve,ms));
// }
// async function example(time) {
    
//     console.log("start");
//     await pause(time);
//     console.log("after 2 second")
// }
// example(2000)
//2. Canceling a Promise (or stopping it)


function cancelablePromise(executor) {
    let cancel;
    const cancelPromise = new Promise((_, reject) => cancel = reject);
  
    const promise = new Promise((resolve, reject) => {
      const cancelWrapper = (reason) => {
        reject(reason);
      };
  
      executor(resolve, reject, cancelWrapper);
    });
  
    return { promise, cancel };
  }
  
  const { promise, cancel } = cancelablePromise((resolve, reject, cancel) => {
    setTimeout(() => {
      resolve("Completed!");
    }, 5000); 
  });
  
  setTimeout(() => cancel("Operation canceled"), 2000); 
  
  promise
    .then(result => console.log(result))
    .catch(error => console.log(error)); 
  
  










