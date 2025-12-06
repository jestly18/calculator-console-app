const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function add(numbers) {
    return numbers.reduce((sum, n) => sum + n, 0);
}

function subtract(numbers) {
    return numbers.reduce((result, n, i) => i === 0 ? n : result - n, 0);
}

function multiply(numbers) {
    return numbers.reduce((result, n) => result * n, 1);
}

function divide(numbers) {
    return numbers.reduce((result, n, i) => {
        if (i !== 0 && n === 0) throw new Error("Cannot divide by zero!");
        return i === 0 ? n : result / n;
    }, 0);
}

function average(numbers) {
    return add(numbers) / numbers.length;
}

function startCalculator() {
    rl.question("Enter numbers separated by commas or spaces (e.g., 2,3,4 or 2 3 4): ", (input) => {
        let numbers = input
            .trim()                          // remove leading/trailing spaces
            .split(/[\s,]+/)                 // split by any comma or space
            .map(n => parseFloat(n))         // convert to numbers
            .filter(n => !isNaN(n));         // remove any invalid entries

        if (numbers.length === 0) {
            console.log("❌ Invalid input. Please enter numbers only.");
            return startCalculator();
        }

        try {
            console.log("\n--- RESULTS ---");
            console.log("Addition: " + add(numbers));
            console.log("Subtraction: " + subtract(numbers));
            console.log("Multiplication: " + multiply(numbers));
            console.log("Division: " + divide(numbers));
            console.log("Average: " + average(numbers));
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
}

startCalculator();
