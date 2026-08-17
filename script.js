let operandX = '';
let operandY = '';
let operator = null;
let result;
let resetCurrent = false;

let numButtons = document.querySelectorAll('.numBtn');
let opButtons = document.querySelectorAll('.opBtn');
let clearBtn = document.querySelector('#clearBtn');
let equalBtn = document.querySelector("#equalBtn");
let lastInput = document.querySelector('.lastInput');
let currentInput = document.querySelector('.currentInput');

numButtons.forEach((button) => {
    button.addEventListener('click', () => {
        if (currentInput.innerText == '0' || resetCurrent) resetCurrentDisplay();
        appendDigit(button.innerText);
    });
});

opButtons.forEach((button) => {
    button.addEventListener('click', () => updateOperator(button.innerText));
});

clearBtn.addEventListener('click', clear);
equalBtn.addEventListener('click', evaluate);

function resetCurrentDisplay() {
    currentInput.innerText = '';
    resetCurrent = false;
}

function clear() {
    currentInput.innerText = '0';
    lastInput.innerText = '';
    operandX = '';
    operandY = '';
    operator = null;
}

function appendDigit(digit) {
    currentInput.innerText += digit;
}

function updateOperator(op) {
        operandX = Number(currentInput.innerText);
        operator = op;
        lastInput.innerText = `${operandX} ${operator}`;
        resetCurrent = true;
}

function evaluate() {
    if (operator == null || resetCurrent == true) return;
    operandY = Number(currentInput.innerText);
    result = operate(operator, operandX, operandY);
    if (result == null) return;
    lastInput.innerText += ` ${operandY} = ${result}`;
    currentInput.innerText = result;
    operator = null;
    resetCurrent = true;
}

function roundToTwoDecimals(val) {
    return Math.round(val * 100) / 100;
}

function add(x, y) {
    return roundToTwoDecimals(x + y);
}

function subtract(x, y) {
    return roundToTwoDecimals(x - y);
}

function multiply(x, y) {
    return roundToTwoDecimals(x * y);
}

function divide(x, y) {
    return roundToTwoDecimals(x / y);
}

function operate(operator, x, y) {
    switch (operator) {
        case '+':
            return add(x, y);
        case '-':
            return subtract(x, y);
        case '*':
            return multiply(x, y);
        case '/':
            if (y == 0) {
                alert("No dividing by zero!");
                return null;
            }
            return divide(x, y);

        default:
            alert("Invalid operator");
    }
}

