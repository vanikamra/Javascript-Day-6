/* Problem Statement:
Create a function that simulates a series of data processing steps with potential failures at each step. Handle errors for each step and ensure that the function can recover or report failures correctly. */
// Simulated function to read data from a source
function readData() {
  return new Promise((resolve, reject) => {
      setTimeout(() => {
          // Simulate random success or failure
          Math.random() > 0.2 ? resolve('Raw data') : reject(new Error('Failed to read data'));
      }, 1000);
  });
}

// Simulated function to process data
function processData(data) {
  return new Promise((resolve, reject) => {
      setTimeout(() => {
          // Simulate random success or failure
          Math.random() > 0.2 ? resolve(data + ' processed') : reject(new Error('Failed to process data'));
      }, 1000);
  });
}

// Simulated function to save processed data
function saveData(data) {
  return new Promise((resolve, reject) => {
      setTimeout(() => {
          // Simulate random success or failure
          Math.random() > 0.2 ? resolve('Data saved') : reject(new Error('Failed to save data'));
      }, 1000);
  });
}

// Main function to perform a series of asynchronous operations
async function performDataOperations() {
  try {
      const data = await readData();
      console.log('Data read successfully:', data);

      try {
          const processedData = await processData(data);
          console.log('Data processed successfully:', processedData);

          try {
              const result = await saveData(processedData);
              console.log(result);
          } catch (saveError) {
              console.error('Error saving data:', saveError);
          }
      } catch (processError) {
          console.error('Error processing data:', processError);
      }
  } catch (readError) {
      console.error('Error reading data:', readError);
  }
}

// Example usage
performDataOperations();
