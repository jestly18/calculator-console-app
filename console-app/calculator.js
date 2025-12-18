function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

function average(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}

// Example usage
try {
  const a = 10;
  const b = 5;
  const nums = [10, 5, 15];

  console.log("Add:", add(a, b));
  console.log("Subtract:", subtract(a, b));
  console.log("Multiply:", multiply(a, b));
  console.log("Divide:", divide(a, b));
  console.log("Average:", average(nums));
} catch (error) {
  console.error("Error:", error.message);
}
