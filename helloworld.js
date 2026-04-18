// app.js - Hello World Node.js Application

/**
 * Generates a greeting message for a given name.
 * @param {string} name - The name to greet.
 * @returns {string} The greeting message.
 */
function greet(name) {
  return `Hello, ${name}!`;
}

/**
 * Returns the current date and time as a formatted string.
 * @returns {string} The formatted date/time string.
 */
function getCurrentDateTime() {
  return new Date().toLocaleString();
}

/**
 * Prints a greeting along with the current date and time.
 * @param {string} name - The name to greet.
 */
function printGreeting(name) {
  const message = greet(name);
  const dateTime = getCurrentDateTime();
  console.log(`${message}`);
  console.log(`Today is: ${dateTime}`);
}

// Main entry point
function main() {
  const name = process.argv[2] || "World";
  printGreeting(name);
}

main();