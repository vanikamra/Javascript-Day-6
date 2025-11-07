/* Problem Statement:Simulate a multi-step order processing system where each step uses callbacks.
Using call backs */

// Function to process an order
function processOrder(orderId, callback) {
  setTimeout(() => {
      if (orderId) {
          callback(null, `Order ${orderId} processed`);
      } else {
          callback('Order ID missing', null);
      }
  }, 1500);
}

// Function to ship an order
function shipOrder(orderId, callback) {
  setTimeout(() => {
      if (orderId) {
          callback(null, `Order ${orderId} shipped`);
      } else {
          callback('Order ID missing', null);
      }
  }, 2000);
}

// Main function to handle the entire order process
function handleOrder(orderId) {
  processOrder(orderId, (error, result) => {
      if (error) {
          console.error('Error in processing order:', error);
          return;
      }
      console.log(result); // Output: Order processed
      shipOrder(orderId, (error, result) => {
          if (error) {
              console.error('Error in shipping order:', error);
              return;
          }
          console.log(result); // Output: Order shipped
      });
  });
}

// Call the main function
handleOrder(123);
