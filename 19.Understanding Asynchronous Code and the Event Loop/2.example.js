/*Asynchronous File Reading Simulation

Problem: Simulate reading multiple files asynchronously where each file reading operation takes a different amount of time.
This example demonstrates handling multiple asynchronous operations with delays. */

// Function to simulate reading a file with a random delay
function readFile(fileName) {
	return new Promise((resolve) => {
    	const delay = Math.floor(Math.random() * 2000) + 1000; // Random delay between 1 and 3 seconds
        console.log(`Reading file: ${fileName} (will take ${delay}ms)`);
    	
    	setTimeout(() => {
            console.log(`File ${fileName} read.`);
            resolve(fileName);
    	}, delay);
	});
}
 
// Function to simulate reading multiple files concurrently
async function readMultipleFiles(fileNames) {
    console.log("Starting file reading...");
	
	// Start reading all files concurrently
	const readPromises = fileNames.map(fileName => readFile(fileName));
	
	// Wait for all file reads to complete
	const results = await Promise.all(readPromises);
	
    console.log("All files read:");
    results.forEach(fileName => {
    	console.log(`- ${fileName}`);
	});
}
 
// Array of file names to read
const files = ['file1.txt', 'file2.txt', 'file3.txt'];
 
// Call the function to read multiple files
readMultipleFiles(files);
