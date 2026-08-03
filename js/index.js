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
  let result;

  if (operator === "+") {
    result = add(num1, num2);
  } else if (operator === "-") {
    result = subtract(num1, num2);
  } else if (operator === "*") {
    result = multiply(num1, num2);
  } else if (operator === "/") {
    result = divide(num1, num2);
  }

  // Don't try to round error messages
  if (typeof result === "number") {
    const parts = result.toString().split(".");

    if (parts.length > 1 && parts[1].length > 6) {
      result = Number(result.toFixed(6));
    }
  }

  return result;
}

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

/**
 * Bruh i lowkey dont get this stuff
 * for a third operator scenario
 * if (operator === "") {
    // First operator
    // Save first number
    // Save operator
    // Wait for second number
} else {
    // Continuing a chain
    // Read second number
    // Calculate
    // Show result
    // Make result the new first number
    // Save the new operator
    // Wait for the next number
}
 */
const operators = document.querySelectorAll(".operator");
for (let i = 0; i < operators.length; i++) {
  operators[i].addEventListener("click", () => {
    if (operator === "") {
      firstNumber = parseFloat(display.textContent);
      operator = operators[i].textContent;
      waitingForSecondNumber = true;
    } else {
      secondNumber = parseFloat(display.textContent);
      const result = operate(operator, firstNumber, secondNumber);
      firstNumber = result;
      display.textContent = result;
      operator = operators[i].textContent;
      waitingForSecondNumber = true;
    }
  });
}

const equals = document.querySelector("#equals");
equals.addEventListener("click", () => {
  secondNumber = parseFloat(display.textContent);
  const result = operate(operator, firstNumber, secondNumber);
  firstNumber = result;
  display.textContent = result;
  operator = "";
});

const clear = document.querySelector("#clear");
clear.addEventListener("click", () => {
  display.textContent = "0";
  firstNumber = 0;
  secondNumber = 0;
  operator = "";
  waitingForSecondNumber = false;
});

const decimal = document.querySelector("#decimal");
decimal.addEventListener("click", () => {
  if (display.textContent.includes(".")) {
    return;
  } else {
    display.textContent += decimal.textContent;
  }
});

const backspace = document.querySelector("#backspace");
backspace.addEventListener("click", () => {
  console.log(display.textContent);
  display.textContent = display.textContent.slice(0, -1);
  console.log(display.textContent);
  if (display.textContent === "") {
    display.textContent = "0";
  }
});

document.addEventListener("keydown", (event) => {
  for (let i = 0; i < btn.length; i++) {
    if (btn[i].textContent === event.key) {
      btn[i].click();
      break;
    }
  }
  for (let i = 0; i < operators.length; i++) {
    if (operators[i].textContent === event.key) {
      operators[i].click();
      break;
    }
  }

  if (event.key === "Enter") {
    equals.click();
  }

  if (event.key === "Backspace") {
    backspace.click();
  }

  if (event.key === "Escape") {
    clear.click();
  }

  if (event.key === ".") {
    decimal.click();
  }
});
