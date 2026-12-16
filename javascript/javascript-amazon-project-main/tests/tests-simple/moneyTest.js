import { formatCurrency } from "../../scripts/utils/money.js";

console.log("test suite formatCurrency");
console.log("canvert cent into dollars");

if (formatCurrency(2095) === "20.95") {
  console.log("pass");
} else {
  console.log("fail");
}

console.log("test eage case of 0");

if (formatCurrency(0) === "0.00") {
  console.log("pass");
} else {
  console.log("fail");
}

if (formatCurrency(1111) === "11.11") {
  console.log("pass");
} else {
  console.log("fail");
}

console.log("test eage case of round .5");

if (formatCurrency(2000.5) === "20.01") {
  console.log("pass");
} else {
  console.log("fail");
}

console.log("test eage case of round .4");

if (formatCurrency(2000.4) === "20.01") {
  console.log("pass");
} else {
  console.log("fail");
}

if (formatCurrency(2000.4) === "20.00") {
  console.log("pass");
} else {
  console.log("fail");
}
