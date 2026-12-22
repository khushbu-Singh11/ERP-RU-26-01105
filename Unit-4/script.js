const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const result = document.getElementById("result");

function getNumbers() {
  if (firstInput.value === "" || secondInput.value === "") {
    result.textContent = "Please enter both numbers.";
    return null;
  }
  return [Number(firstInput.value), Number(secondInput.value)];
}

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) {
    result.textContent = "Division by zero is not allowed.";
    return null;
  }
  return a / b;
}

function calculate(operation) {
  const numbers = getNumbers();
  if (!numbers) return;
  const [a, b] = numbers;
  const answer = operation(a, b);
  if (answer !== null) result.textContent = "Result: " + answer;
}

document.getElementById("add").addEventListener("click", () => calculate(add));
document.getElementById("subtract").addEventListener("click", () => calculate(subtract));
document.getElementById("multiply").addEventListener("click", () => calculate(multiply));
document.getElementById("divide").addEventListener("click", () => calculate(divide));