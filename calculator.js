const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// FUNCTIONS
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
    if (b === 0) throw new Error("Cannot divide by zero!");
    return a / b;
}
function average(a, b) { return (a + b) / 2; }

// MAIN LOOP
function startCalculator() {
    rl.question("Enter first number: ", (num1) => {
        rl.question("Enter second number: ", (num2) => {

            let a = parseFloat(num1);
            let b = parseFloat(num2);

            if (isNaN(a) || isNaN(b)) {
                console.log("❌ Invalid input. Please enter numbers only.");
                return startCalculator();
            }

            try {
                console.log("\n--- RESULTS ---");
                console.log("Addition: " + add(a, b));
                console.log("Subtraction: " + subtract(a, b));
                console.log("Multiplication: " + multiply(a, b));
                console.log("Division: " + divide(a, b));
                console.log("Average: " + average(a, b));
            } catch (err) {
                console.log("ERROR: " + err.message);
            }

            rl.question("\nDo you want to calculate again? (y/n): ", (answer) => {
                if (answer.toLowerCase() === "y") {
                    startCalculator();
                } else {
                    console.log("Goodbye!");
                    rl.close();
                }
            });
        });
    });
}

startCalculator();
