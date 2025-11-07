// Simulate a long-running task (e.g., a network request)
setTimeout(() => {
  console.log("This will log after 2 seconds.");
}, 2000); // The callback function will be executed after 2000 milliseconds (2 seconds)

console.log("This will log immediately.");