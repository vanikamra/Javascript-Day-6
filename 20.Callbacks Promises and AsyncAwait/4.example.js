/* Problem Statement: Simulate a simple email notification system where a callback handles success or failure.
Using Call Backs */


// Simulates sending an email
function sendEmail(recipient, message, callback) {
  setTimeout(() => {
      if (recipient && message) {
          callback(null, `Email sent to ${recipient}: ${message}`);
      } else {
          callback('Failed to send email', null);
      }
  }, 1000);
}

// Callback function to handle email result
function handleEmailResult(error, result) {
  if (error) {
      console.error('Error:', error);
  } else {
      console.log(result);
  }
}

// Send an email and handle the result
sendEmail('user@example.com', 'Hello, World!', handleEmailResult);
