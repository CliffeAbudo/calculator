let firstNumber = 0;
let secondNumber = 0;
let operator = "";

function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  return num1 / num2;
}

function operate(operator, num1, num2) {
  if (operator === "+") {
    return add(num1, num2);
  } else if (operator === "-") {
    return subtract(num1, num2);
  } else if (operator === "*") {
    return multiply(num1, num2);
  } else if (operator === "/") {
    return divide(num1, num2);
  }
}

const btn = document.querySelectorAll(".digit");
const display = document.querySelector(".display");
for (let i = 0; i < btn.length; i++) {
  btn[i].addEventListener("click", () => {
    if (display.textContent === "0") {
      display.textContent = btn[i].textContent;
    } else {
      display.textContent += btn[i].textContent;
    }
  });
}
