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
  const response = prompt("what's the first number");
  const numA = Number(response);
  getOp(numA);
}

function getOp(numA) {
  const op = prompt("pick an operation: +-");
  getB(numA, op);
}

function getB(numA, op) {
  const response = prompt("what's the second number");
  const numB = Number(response);
  calculate(numA, numB, op);
}
