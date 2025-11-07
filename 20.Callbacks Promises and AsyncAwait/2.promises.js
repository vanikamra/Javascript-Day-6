function fetchData(url) { // Function returns a promise
  return new Promise((resolve, reject) => { // Create a new promise
    // Simulate a network request
    setTimeout(() => {
      console.log("Data fetched from:", url);
      resolve("Fetched data"); // Resolve the promise with data
    }, 2000);
  });
}

fetchData("https://api.example.com") // Call fetchData, which returns a promise
  .then((data) => { // Handle the resolved promise
    console.log("Promise received data:", data); 
  })
  .catch((error) => { // Handle rejected promise
    console.error("Error fetching data:", error);
  });

console.log("This will log immediately.");