function fetchData(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url === "https://api.error.com") {
        reject(new Error("Invalid API URL")); // Reject the promise
      } else {
        resolve("Data fetched successfully"); // Resolve the promise
      }
    }, 2000);
  });
}

fetchData("https://api.error.com")
  .then((data) => {
    console.log("Data:", data);
  })
  .catch((error) => {
    console.error("Error:", error.message); // Handle the rejected promise
  });