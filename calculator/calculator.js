

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
    if (b === 0) return "error: Division by zero";
    return a / b;
}

let history = [];

function addToHistory(a, b, operator, result) {
    history.push({ operand1: a, operand2: b, operator: operator, result: result });
}

function displayHistory() {
    if (history.length === 0) {
        console.log("No calculations stored.");
    } else {
        console.log("\nCalculation History:");
        history.forEach((calc, index) => {
            console.log(`${index + 1}: ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`);
        });
        console.log("");
    }
}

let result1 = add(5, 3);          
let result2 = subtract(10, 4);    
let result3 = multiply(2, 7);     
let result4 = divide(20, 4);      
let result5 = divide(10, 0);      


addToHistory(5, 3, '+', result1);
addToHistory(10, 4, '-', result2);
addToHistory(2, 7, '*', result3);
addToHistory(20, 4, '/', result4);
addToHistory(10, 0, '/', result5);

displayHistory();
