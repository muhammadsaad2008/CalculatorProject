const display = document.querySelector(".display");
const clearButton = document.querySelector(".clear");
const backspaceButton = document.querySelector(".backspace");
const buttons = document.querySelectorAll(".number");
const operatorButton = document.querySelectorAll(".operator");
const equalButton = document.querySelector(".equal");
const decimalButton = document.querySelector(".decimal");
const percentageButton = document.querySelector(".percentage");

//keyboard keydown code

document.addEventListener("keydown", function (event) {

    //Decimal 

    if (event.key == ".") {
        decimal();
    }

    //Numbers

    if (event.key >= "0" && event.key <= "9") {

        addNumber(event.key);

    }

    //Operators 

    if (
        event.key == "+" ||
        event.key == "-" ||
        event.key == "*" ||
        event.key == "/"
    ) {

        let value = event.key;

        if (value == "*") {
            value = "×";
        } else if (value == "/") {
            value = "÷";
        } else if (value == "-") {
            value = "−";
        }

        addOperator(value);

    }

    //Clear

    if (event.key == "Escape") {
        clearDisplay();
    }

    //Equal

    if (event.key == "=" || event.key == "Enter") {
        calculateResult();
    }

    //Backspace

    if (event.key == "Backspace") {
        backspace();
    }

});


//Functions


//Clear Display 

function clearDisplay() {
    display.value = "0";
}


// Operators 

function addOperator(value) {

    const lastCharacter = display.value[display.value.length - 1];

    if (
        lastCharacter == "+" ||
        lastCharacter == "−" ||
        lastCharacter == "×" ||
        lastCharacter == "÷"
    ) {
        display.value = display.value.slice(0, -1);
    }

    display.value += value;
}


//Numbers

function addNumber(value) {
    if (display.value == "0") {
        display.value = value;
    } else {
        display.value += value;
    }
}


//Equal 

function calculateResult() {
    let expression = display.value;
    expression = expression.replaceAll("×", "*");
    expression = expression.replaceAll("÷", "/");
    expression = expression.replaceAll("−", "-");
    try {
        let result = eval(expression);
        if (!isFinite(result)) {
            display.value = "Cannot divide by zero";
        } else {
            display.value = result;
        }
    } catch {
        display.value = "Error";
    }
}


//Backspace 

function backspace() {
    display.value = display.value.slice(0, -1);

    if (display.value == "") {
        display.value = "0";
    }
}


//Decimal

function decimal() {
    let parts = display.value.split(/[+\−×÷]/);
    let currentNumber = parts[parts.length - 1];
    const lastCharacter = display.value[display.value.length - 1];
    if (
        lastCharacter == "+" ||
        lastCharacter == "−" ||
        lastCharacter == "×" ||
        lastCharacter == "÷"
    ) {
        display.value += "0.";
        return;
    }
    if (currentNumber.includes(".")) {
        return;
    }

    display.value += ".";
}


//Percentage 

function percentage() {
    display.value = Number(display.value) / 100;
}


//Call Percentage Function


percentageButton.addEventListener("click", function () {
    percentage();
});



//Call Decimal Number Function


decimalButton.addEventListener("click", function () {
    decimal();
});



//Call Number function


buttons.forEach(function (button) {
    button.addEventListener("click", function (event) {
        const value = event.target.textContent;
        addNumber(value);
    });
});


//Call Operator function

operatorButton.forEach(function (button) {
    button.addEventListener("click", function (event) {

        const value = event.target.textContent;
        addOperator(value);

    });
});



//Call Equal function


equalButton.addEventListener("click", function () {
    calculateResult();
});


//Call Clear Function


clearButton.addEventListener("click", function () {
    clearDisplay();

});


//Call Backspace Function

backspaceButton.addEventListener("click", function () {
    backspace();
});