function callbackCalculate() {
  //   getA((a) => {
  getANumber((a) => {
    getOp((op) => {
      //   getB((b) => {
      getANumber((b) => {
        // assert on a and b, or the op
        calculate(a, b, op);
      });
    });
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
function getANumber(cb) {
  const response = prompt("what is the number?");
  const a = parseInt(response);
  cb(a);
}
function getOp(cb) {
  const op = prompt("what's the operation: +-");
  cb(op);
}
