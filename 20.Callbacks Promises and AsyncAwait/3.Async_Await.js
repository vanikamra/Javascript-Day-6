async function fetchData(url) { // Function marked as 'async'
  try {
    // Simulate a network request
    const response = await new Promise((resolve) => {
      setTimeout(() => {
        console.log("Data fetched from:", url);
        resolve("Fetched data");
      }, 2000);
    });
    return response;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

async function main() {
  try {
    const data = await fetchData("https://api.example.com");
    console.log("Async/Await received data:", data);
  } catch (error) {
    console.error("Error in main function:", error);
  }
}

main();

console.log("This will log immediately.");