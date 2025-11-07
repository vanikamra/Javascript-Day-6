/* Problem Statement:Simulate a real-time chat system where messages
are fetched and processed using promises.

Using promises */

// Function to simulate fetching chat messages
function fetchMessages(chatId) {
  return new Promise((resolve, reject) => {
      setTimeout(() => {
          if (chatId) {
              resolve([
                  { user: 'John', message: 'Hello!' },
                  { user: 'Jane', message: 'Hi there!' }
              ]);
          } else {
              reject('Chat ID is required');
          }
      }, 2000);
  });
}

// Function to simulate processing chat messages
function processMessages(messages) {
  return new Promise((resolve, reject) => {
      setTimeout(() => {
          const processedMessages = messages.map(msg => `${msg.user}: ${msg.message}`);
          resolve(processedMessages);
      }, 1000);
  });
}

// Use promises to fetch and process messages
fetchMessages(1)
  .then(messages => processMessages(messages))
  .then(processedMessages => {
      console.log('Processed Messages:', processedMessages);
  })
  .catch(error => {
      console.error('Error:', error);
  });
