/* Problem Statement: Simulate a user authentication process with multiple async steps
(fetching user data, verifying credentials, and logging in).

Using async-await */
// Function to simulate fetching user data
async function fetchUserData(userId) {
  return new Promise((resolve) => {
      setTimeout(() => {
          resolve({ id: userId, username: 'user1', password: 'pass123' });
      }, 1500);
  });
}

// Function to simulate verifying user credentials
async function verifyCredentials(userData, password) {
  return new Promise((resolve, reject) => {
      setTimeout(() => {
          if (userData.password === password) {
              resolve('Credentials verified');
          } else {
              reject('Invalid password');
          }
      }, 1000);
  });
}

// Function to simulate logging in a user
async function loginUser(userId, password) {
  try {
      const userData = await fetchUserData(userId); // Fetch user data
      const verificationResult = await verifyCredentials(userData, password); // Verify credentials
      console.log(verificationResult); // Output verification result
  } catch (error) {
      console.error('Error:', error); // Handle any errors
  }
}

// Call the function to log in a user
loginUser(1, 'pass123');
