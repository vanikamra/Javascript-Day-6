function calculate(a, b, operation) {
  let result;
  switch (operation) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    default:
      result = "Invalid operation";
  }
  console.log(result);
}

function getA() {
  const response = prompt("whats the first number");
  return new Promise((resolve, reject) => {
    const number = parseInt(response);
    if (isNaN(number)) {
      return reject(new Error("that's NaN"));
    }
    resolve(number);
  });
}
function getB(a, op) {
  const response = prompt("whats the first number");
  return new Promise((resolve, reject) => {
    const number = parseInt(response);
    if (isNaN(number)) {
      return reject(new Error("that's NaN"));
    }
    resolve([a, op, number]);
  });
}
function getOp(a) {
  const response = prompt("whats the operation");
  return new Promise((resolve, reject) => {
    if (!"+-".includes(response)) {
      reject(new Error("your chosen operation is unsupported"));
    }
    resolve([a, response]);
  });
}
getA()
  .then((a) => {
    console.log(`the number is ${a}`);
    return a;
  })
  .then((a) => {
    console.log(a);
    return getOp(a);
  })
  .then((args) => {
    const [a, op] = args;
    return getB(a, op);
  })
  .then((args) => {
    const [a, op, b] = args;
    calculate(a, b, op);
  })
  .catch((err) => console.error(err));
