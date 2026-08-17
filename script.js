let operandX = '';
let operandY = '';
let operator = '';
let resetCurrent = false;

let numButtons = document.querySelectorAll('.numBtn');
let opButtons = document.querySelectorAll('.opBtn');
let lastInput = document.querySelector('.lastInput');
let currentInput = document.querySelector('.currentInput');

numButtons.forEach((button) => {
    button.addEventListener('click', () => {
        if (currentInput.innerText == '0' || resetCurrent) clearCurrentDisplay();
        currentInput.innerText += button.innerText;
    });
});

opButtons.forEach((button) => {
    button.addEventListener('click', () => {
        operandX = parseInt(currentInput.innerText);
        operator = button.innerText;
        lastInput.innerText = currentInput.innerText + " " + operator;
        resetCurrent = true;
    });
});

function clearCurrentDisplay() {
    currentInput.innerText = '';
    resetCurrent = false;
}

function add(x, y) {
    console.log(Math.round(x + y));
}

function subtract(x, y) {
    console.log(Math.round(x - y));
}

function multiply(x, y) {
    console.log(Math.round(x * y));
}

function divide(x, y) {
    console.log(Math.round(x / y));
}

function operate(operator, x, y) {
    switch (operator) {
        case '+':
            add(x, y);
            break;
        case '-':
            subtract(x, y);
            break;
        case '*':
            multiply(x, y);
            break;
        case '/':
            if (y == 0) {
                alert("No dividing by zero!");
                break;
            }
            divide(x, y);
            break;
        default:
            alert("Invalid operator");
    }
}

