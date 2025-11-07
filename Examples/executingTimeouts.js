function randomDelay(callback) {
  console.log(callback);
  setTimeout(function timedOut() {
    callback();
  }, Math.random() * 2000);
}

randomDelay(function one() {
  console.log("one");
});
randomDelay(function two() {
  console.log("two");
});
randomDelay(function three() {
  console.log("three");
});
randomDelay(function four() {
  console.log("four");
});
randomDelay(function five() {
  console.log("five");
});

function getTheFastOnes(message) {
  return new Promise((resolve, reject) => {
    setTimeout(function rejected() {
      reject("too long for " + message);
    }, 1000);
    randomDelay(function resolved() {
      resolve(message);
    });
  });
}
for (let count = 1; count <= 5; count++) {
  const promise = getTheFastOnes("promise" + count);
  promise
    .then((result) => console.log(result))
    .catch((reason) => console.error(reason));
}
