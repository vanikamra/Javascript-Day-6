function getOp() {
  const response = prompt("whats the operation");
  return new Promise((resolve, reject) => {
    if (!"+-".includes(response)) {
      reject(new Error("your chosen operation is unsupported"));
    }
    resolve(response);
  });
}
function getANumber() {
  const response = prompt("whats the first number");
  return new Promise((resolve, reject) => {
    const number = parseInt(response);
    if (isNaN(number)) {
      return reject(new Error("that's NaN"));
    }
    resolve(number);
  });
}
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
async function awaitCalculator() {
  const a = await getANumber();
  const op = await getOp();
  const b = await getANumber();
  calculate(a, b, op);
}
