function fetchData(url, callback) { // Function takes a URL and a callback function
  // Simulate a network request
  setTimeout(() => {
    console.log("Data fetched from:", url);
    callback("Fetched data"); // Call the callback function with the data
  }, 2000); // Simulate a 2-second delay
}

fetchData("https://api.example.com", (data) => { // Call fetchData, passing a callback
  console.log("Callback received data:", data); 
});

console.log("This will log immediately.");