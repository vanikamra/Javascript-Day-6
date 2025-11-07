/* Problem Statement: Simulate a to-do list application where tasks are fetched and displayed using async/await.
Using async-await */

// Function to simulate fetching tasks
async function fetchTasks() {
  return new Promise((resolve) => {
      setTimeout(() => {
          resolve(['Task 1', 'Task 2', 'Task 3']);
      }, 1000);
  });
}

// Function to display tasks
async function displayTasks() {
  try {
      const tasks = await fetchTasks(); // Wait for tasks to be fetched
      console.log('Tasks:', tasks);
  } catch (error) {
      console.error('Error:', error);
  }
}

// Call the function to display tasks
displayTasks();
