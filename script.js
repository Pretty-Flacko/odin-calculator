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
    const num1 = Number(a), num2 = Number(b);
    return operationMap[operator](num1, num2);
}

const buttons = document.querySelectorAll("button");
const display = document.querySelector(".display");
let currentValue = operator = chosenOperator = null;
let shouldResetDisplay = false;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (operationMap[value]) {
            if (currentValue === null) {
                currentValue = display.textContent;
            } else if (operator && !shouldResetDisplay) {
                currentValue = operate(currentValue, display.textContent, operator);
                display.textContent = currentValue;
            }
            operator = value;
            shouldResetDisplay = true;
            
            if (chosenOperator) chosenOperator.style.backgroundColor = null;
            chosenOperator = button;
            button.style.backgroundColor = "yellow";
        }

        else if (value === "=") {
            
            if (operator && currentValue !== null) {
                currentValue = operate(currentValue, display.textContent, operator);
                display.textContent = currentValue;
            }
            operator = null;

            if (chosenOperator) chosenOperator.style.backgroundColor = null;
            chosenOperator = null;
        }
        
        else if (value === "C") {
            display.textContent = "";
            if (chosenOperator) chosenOperator.style.backgroundColor = null;
            currentValue = operator = chosenOperator = null;
            shouldResetDisplay = false;
        }
        
        else {
            if (shouldResetDisplay) {
                display.textContent = "";
                shouldResetDisplay = false;
            }
            display.textContent += value;
        }
    });
});