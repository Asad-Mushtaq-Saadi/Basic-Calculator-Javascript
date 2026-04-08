// GLOBAL VARIABLES 
var input_get = "";
var last_answer = "";
var startNewNumber = false;
var justCalculated = false;

var inputField = document.querySelector('input');
var equationDiv = document.querySelector('.equation');
var historyList = document.querySelector('.history-list');

//  BUTTON TARGETING 
document.querySelectorAll('.btn').forEach(function (button) {
  button.addEventListener('click', function () {

    let val = button.textContent;
    let isOperator = ["+", "-", "x", "÷"].includes(val);

    //  RESET AFTER EQUAL 
    if (justCalculated ) {
      inputField.value = "";
      input_get = "";
      equationDiv.textContent = "";
      justCalculated = false;
    }

    //  OPERATOR 
    if (isOperator) {

      // prevent operator without number
      if (!input_get) return;

      input_get += val;
      startNewNumber = true;
      equationDiv.textContent = input_get;
      return;
    }

    //  NUMBER 
    if (startNewNumber) {
      inputField.value = val;      // replace after operator
      startNewNumber = false;
    } else {
      if (inputField.value === "0") inputField.value = "";
      inputField.value += val;     // append number
    }

    input_get += val;
    equationDiv.textContent = input_get;
  });
});

//  EQUAL 
document.querySelector('.equal').addEventListener('click', function () {
  if (!input_get) return;
  precedence();
});

//  PRECEDENCE FUNCTION 
function precedence() {

  let expression = input_get;
  let splitValue = expression.split(/([+x÷-])/);

  // replace symbols
  for (let i = 0; i < splitValue.length; i++) {
    if (splitValue[i] === "x") splitValue[i] = "*";
    if (splitValue[i] === "÷") splitValue[i] = "/";
  }

  // * and /
  for (let i = 0; i < splitValue.length; i++) {
    if (splitValue[i] === "*" || splitValue[i] === "/") {
      let a = parseFloat(splitValue[i - 1]);
      let b = parseFloat(splitValue[i + 1]);
      let result = splitValue[i] === "*" ? a * b : a / b;
      splitValue.splice(i - 1, 3, result);
      i--;
    }
  }

  // + and -
  for (let i = 0; i < splitValue.length; i++) {
    if (splitValue[i] === "+" || splitValue[i] === "-") {
      let a = parseFloat(splitValue[i - 1]);
      let b = parseFloat(splitValue[i + 1]);
      let result = splitValue[i] === "+" ? a + b : a - b;
      splitValue.splice(i - 1, 3, result);
      i--;
    }
  }

  let finalResult = splitValue[0];

  //  ADD TO HISTORY 
  let historyItem = document.createElement('li');
  historyItem.textContent = `${expression} = ${finalResult}`;
  historyList.prepend(historyItem);

  //  DISPLAY RESULT 
  inputField.value = finalResult;
  last_answer = finalResult;
  input_get = finalResult.toString();
  justCalculated = true;
}

//  ANSWER BUTTON 
document.querySelector('.Ans').addEventListener('click', function () {

  if (!last_answer) return;

  if (justCalculated) {
    inputField.value = "";
    input_get = "";
    equationDiv.textContent = "";
    justCalculated = false;
  }

  inputField.value += last_answer;
  input_get += last_answer;
  equationDiv.textContent = input_get;
});

//  CLEAR ALL 
document.querySelector('.AC').addEventListener('click', function () {
  inputField.value = "0";
  input_get = "";
  last_answer = "";
  equationDiv.textContent = "";
  justCalculated = false;
  startNewNumber = false;
});

//  CLEAR LAST 
document.querySelector('.C').addEventListener('click', function () {

  if (justCalculated) return;

  input_get = input_get.slice(0, -1);
  inputField.value = inputField.value.slice(0, -1) || "0";
  equationDiv.textContent = input_get;
});
