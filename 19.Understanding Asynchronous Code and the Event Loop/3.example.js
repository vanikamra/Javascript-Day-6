/*Chained Asynchronous Operations with Promises

Problem: Create a series of asynchronous operations using Promises to simulate fetching
data from a server and processing it. Each step should depend on the previous step. */
 
// Function to simulate fetching data from a server
function fetchData() {
	return new Promise((resolve, reject) => {
        console.log("Fetching data...");
    	
    	// Simulate a delay for fetching data
    	setTimeout(() => {
        	const data = { id: 1, name: "John Doe" };
            resolve(data); // Resolve with the fetched data
    	}, 1500);
	});
}
 
// Function to simulate processing the fetched data
function processData(data) {
	return new Promise((resolve, reject) => {
        console.log("Processing data...");
    	
    	// Simulate a delay for processing data
    	setTimeout(() => {
        	const processedData = { ...data, processed: true };
            resolve(processedData); // Resolve with processed data
    	}, 1000);
	});
}
 
// Function to simulate saving the processed data
function saveData(data) {
	return new Promise((resolve, reject) => {
        console.log("Saving data...");
    	
    	// Simulate a delay for saving data
    	setTimeout(() => {
            console.log("Data saved:", data);
            resolve("Success"); // Resolve with a success message
    	}, 500);
	});
}
 
// Chaining Promises
fetchData()
	.then(processData)
	.then(saveData)
	.then(result => console.log("All operations completed:", result))
	.catch(error => console.error("An error occurred:", error));
