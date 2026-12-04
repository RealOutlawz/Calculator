let num1 = "";
let num2 = "";
let operator = "";
let equalClicked = false;
let isError = false;

const display = document.getElementById("displayOutput");
const numberButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector(".equals");
const clearButton = document.querySelector(".clear");
const decimalButton = document.querySelector(".decimal");
const negateButton = document.querySelector(".negate");
const percentButton = document.querySelector(".percent");

// takes numbers and operator and calculates
function operate(num1, num2, operator) {
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "x":
      return num1 * num2;
    case "÷":
      if (num2 === 0) {
        return "Error: Division by zero";
      }
      return num1 / num2;
    default:
      return "Error: Invalid operator";
  }
}

/*
Whatever number is pressed their text content eg: 1 or 2 or 3 will be stores into the const variable
If the equal button was already clicked then the display will show the number pressed and set the variable to false
If the equal button was not clicked then the number will be added to the display
If the display is showing an error message then the number restarts a fresh calculation
*/
numberButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const buttonNumValue = event.target.textContent;

    if (isError) {
      // an error message was shown: discard it and start a fresh number
      display.textContent = buttonNumValue;
      num1 = buttonNumValue;
      num2 = "";
      operator = "";
      equalClicked = false;
      isError = false;
      return;
    }

    if (equalClicked) {
      // start a fresh number so the old result is not concatenated onto it
      display.textContent = buttonNumValue;
      equalClicked = false;
      num1 = buttonNumValue;
      num2 = "";
      operator = "";
    } else if (display.textContent === "0") {
      // the display is showing 0, so replace it with the number pressed
      display.textContent = buttonNumValue;
    } else {
      // otherwise add that number onto the numbers already present
      display.textContent += buttonNumValue;
    }

    if (operator) {
      num2 += buttonNumValue; // if the operator has a value in it eg: * or / then it returns true and stores in num2
    } else {
      num1 += buttonNumValue; // if the operator doesnt have a value then it then its stored in num1
    }
  });
});

/* 
when a operator button is clicked the text content of that button "* or / or +" is stored in the operator variable
if we already have a operator variable and num2 assigned to a value then we run the operate function and set that to num1 and displays num1
to continue a new equation using the last value  and then set num2 to be empty 
also if the equal sign is already clicked then we set num2 to be empty and equalClicked to false
*/
operatorButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    if (operator && num2) {
      num1 = operate(+num1, +num2, operator);
      display.textContent = num1;
      num2 = "";
    }
    if (equalClicked) {
      equalClicked = false;
      num2 = "";
    }
    operator = event.target.textContent;
    display.textContent += ` ${operator} `;
  });
});

/* 
when the equals button is clicked it checks to see if num1 num2 and the operator all have values in them
if they do then it calls the operate function and puts that result into a variable
the result is then displayed and also stored into num1 then num2 and the operator and reset to have no value
the equalClicked variable is set to true
if the result is an error message then all values are reset so the next input starts a fresh calculation
*/
equalsButton.addEventListener("click", () => {
  if (num1 && num2 && operator) {
    const result = operate(+num1, +num2, operator);
    display.textContent = result;
    if (typeof result === "string" && result.startsWith("Error")) {
      // the error message is display-only; reset everything so it isn't
      // used as a number in the next calculation
      num1 = "";
      num2 = "";
      operator = "";
      isError = true;
    } else {
      num1 = result;
      num2 = "";
      operator = "";
      isError = false;
    }
    equalClicked = true;
  }
});

//When clear button is clicked all values are reset to empty or false;
clearButton.addEventListener("click", () => {
  num1 = "";
  num2 = "";
  operator = "";
  display.textContent = "0";
  equalClicked = false;
  isError = false;
});

/* 
when the decimal button is clicked a dot is added to the number currently being entered
it is added to num2 while an operator is waiting, otherwise to num1
the equalClicked flag is only used to tell the decimal to start a fresh number
multiple decimal points in the same number are ignored
*/
decimalButton.addEventListener("click", () => {
  const decimalValue = ".";

  if (isError) {
    // an error message was shown: discard it and start a fresh number
    display.textContent = "0.";
    num1 = "0.";
    num2 = "";
    operator = "";
    equalClicked = false;
    isError = false;
    return;
  }

  if (equalClicked) {
    display.textContent = "0.";
    equalClicked = false;
    num1 = "0.";
    num2 = "";
    operator = "";
    return;
  }

  if (operator) {
    // the decimal belongs to the second number
    if (num2.includes(".")) {
      return; // already has a decimal point
    }
    num2 = num2 || "0";
    num2 += decimalValue;
  } else {
    // the decimal belongs to the first number
    if (num1.includes(".")) {
      return; // already has a decimal point
    }
    num1 = num1 || "0";
    num1 += decimalValue;
  }
  display.textContent = num1 + (operator ? ` ${operator} ` : "") + num2;
});

/* 
when the negate button is clicked the sign of the number currently being entered is flipped
it flips num2 while an operator is waiting, otherwise num1
*/
negateButton.addEventListener("click", () => {
  const value = (operator ? num2 : num1) || "0";
  if (value !== "0" && !isNaN(parseFloat(value))) {
    if (operator) {
      num2 = String(-parseFloat(num2));
    } else {
      num1 = String(-parseFloat(num1));
    }
    display.textContent = num1 + (operator ? ` ${operator} ` : "") + num2;
  }
});

/* 
when the percent button is clicked the number currently being entered is divided by 100
it affects num2 while an operator is waiting, otherwise num1
*/
percentButton.addEventListener("click", () => {
  const value = (operator ? num2 : num1) || "0";
  if (!isNaN(parseFloat(value))) {
    if (operator) {
      num2 = String(parseFloat(num2) / 100);
    } else {
      num1 = String(parseFloat(num1) / 100);
    }
    display.textContent = num1 + (operator ? ` ${operator} ` : "") + num2;
  }
});
