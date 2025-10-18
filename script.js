function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a , b) { return a / b; }

const operationMap = {
    "+": add,
    "-": subtract,
    "*": multiply,
    "/": divide,
};

function operate(a, b, operator) {
    return operationMap[operator](a, b);
}

const buttons = document.querySelectorAll("button");
const display = document.querySelector(".display");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        display.textContent = button.textContent;
    });
});