let firstNumber = 0;
let secondNumber = 0;
let operator = "";
let waitingForSecondNumber = false;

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
  if (num2 === 0) {
    return "Error cannot divide by zero";
  } else {
    return num1 / num2;
  }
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

//displaying them buttons
const btn = document.querySelectorAll(".digit");
const display = document.querySelector(".display");
for (let i = 0; i < btn.length; i++) {
  btn[i].addEventListener("click", () => {
    if (waitingForSecondNumber) {
      display.textContent = btn[i].textContent;
      waitingForSecondNumber = false;
    } else if (display.textContent === "0") {
      display.textContent = btn[i].textContent;
    } else {
      display.textContent += btn[i].textContent;
    }
  });
}

const operators = document.querySelectorAll(".operator");
for (let i = 0; i < operators.length; i++) {
  operators[i].addEventListener("click", () => {
    firstNumber = parseFloat(display.textContent);
    operator = operators[i].textContent;
    waitingForSecondNumber = true;
  });
}

const equals = document.querySelector("#equals");
equals.addEventListener("click", () => {
  secondNumber = parseFloat(display.textContent);
  display.textContent = operate(operator, firstNumber, secondNumber);
});

const clear = document.querySelector("#clear");
clear.addEventListener("click", () => {
  display.textContent = "0";
  firstNumber = 0;
  secondNumber = 0;
  operator = "";
  waitingForSecondNumber = false;
});
