/*Problem: You want to display a message in the console after a delay of 2 seconds.*/


//Using a Promises
new Promise((resolve) => {
    setTimeout(() => {
      console.log("Message after 2 seconds!");
      resolve(); // Resolve the promise
    }, 2000);
  }).then(() => {
    // Additional actions can be performed after the timeout
  });