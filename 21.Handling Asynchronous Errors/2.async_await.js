async function fetchData(url) {
  try {
    const response = await new Promise((resolve, reject) => {
      setTimeout(() => {
        if (url === "https://api.error.com") {
          reject(new Error("Invalid API URL")); // Reject the promise
        } else {
          resolve("Data fetched successfully"); // Resolve the promise
        }
      }, 2000);
    });
    return response;
  } catch (error) {
    console.error("Error:", error.message); // Handle the error
  }
}

async function main() {
  try {
    const data = await fetchData("https://api.error.com");
    console.log("Data:", data);
  } catch (error) {
    console.error("Error in main function:", error.message); // Handle the error
  }
}

main();