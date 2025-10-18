function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a , b) {
    if (b === 0) return "Error";
    return a / b;
}

const operationMap = {
    "+": add,
    "-": subtract,
    "*": multiply,
    "/": divide,
};

function operate(a, b, operator) {
    const num1 = parseInt(a), num2 = parseInt(b);
    return operationMap[operator](num1, num2);
}

const buttons = document.querySelectorAll("button");
const display = document.querySelector(".display");
let a = b = operator = chosenOperator = null;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        if (operationMap[button.textContent]) {
            if (chosenOperator) chosenOperator.style.backgroundColor = null;
            a = display.textContent, operator = button.textContent;
            display.textContent = "";
            console.log(a);
            chosenOperator = button;
            button.style.backgroundColor = "yellow";
        } else if (button.textContent === "=") {
            if (chosenOperator) chosenOperator.style.backgroundColor = null;
            if (display.textContent.trim() === "") return;
            b = display.textContent;
            console.log(b);
            display.textContent = operate(a, b, operator);
        } else if (button.textContent === "C") {
            display.textContent = "";
            a = b = operator = chosenOperator = null;
        } else display.textContent += button.textContent;
    });
});