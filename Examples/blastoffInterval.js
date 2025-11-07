// const fs = require("fs");
// const theData = fs.readFileSync("./faker.js");
// console.log(theData.toString());
let count = 5;
const abortId = setInterval(function countdown() {
  if (count == 0) {
    console.log("blastoff");
    return clearInterval(abortId);
  }
  console.log(`t minus ${count}`);
  count -= 1;
}, 1000);
function abortLaunch() {
  clearInterval(abortId);
}
