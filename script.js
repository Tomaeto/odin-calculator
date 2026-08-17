let operandX;
let operandY;
let operator;

let numButtons = document.querySelectorAll('.numBtn');
let opButtons = document.querySelectorAll('.opBtn');
let lastInput = document.querySelector('.lastInput');
let currentInput = document.querySelector('.currentInput');

numButtons.forEach((button) => {
    button.addEventListener('click', () => console.log(parseInt(button.innerText)));
});
opButtons.forEach((button) => {
    button.addEventListener('click', () => console.log(button.innerText));
});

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

function operate(operator, x ,y) {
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

