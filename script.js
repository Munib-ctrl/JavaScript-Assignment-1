// Q1. Alert
// Write a JavaScript program that displays "Welcome to JavaScript" using the alert() function.
alert("Welcome to JavaScript");


// Q2. Alert with Variable
// Create a variable called studentName, store your name in it, and display your name using alert().
var studentName = "Munib Ahmed";
alert(studentName);


// Q3. var
// Create two variables, firstName and lastName, using the var keyword. Store your first and last name and display both in the console.
var firstName = "Munib";
var lastName = "Ahmed";
console.log(firstName);
console.log(lastName);


// Q4. let
// Create a variable called age using let. First assign it the value 15, then change it to 16. Display the updated value in the console.
let age = 15;
age = 16;
console.log(age);


// Q5. const
// Create a variable called country using const. Store your country name in it and display it using console.log().
const country = "Pakistan";
console.log(country);


// Q6. Prompt
// Write a program that asks the user to enter their name using prompt(). Display a welcome message using alert().
let userName = prompt("Enter your name:");
alert("Welcome " + userName);


// Q7. Prompt with Numbers
// Ask the user to enter two numbers using prompt(). Calculate their sum and display the result in the console.
let firstNumber = Number(prompt("Enter first number:"));
let secondNumber = Number(prompt("Enter second number:"));
let sum = firstNumber + secondNumber;
console.log("Sum = " + sum);


// Q8. Arithmetic Operators
// Create two variables, a = 20 and b = 10. Perform the following operations and display their results using console.log(): Addition, Subtraction, Multiplication, Division
let a = 20;
let b = 10;
console.log("Addition = " + (a + b));
console.log("Subtraction = " + (a - b));
console.log("Multiplication = " + (a * b));
console.log("Division = " + (a / b));


// Q9. Modulus Operator
// Ask the user to enter a number using prompt(). Use the modulus (%) operator to find the remainder when the number is divided by 2.
let number = Number(prompt("Enter a number:"));
let remainder = number % 2;
console.log("Remainder = " + remainder);


// Q10. Mini Calculator
// Create a simple calculator using prompt(). Ask the user to enter two numbers and perform the following operations: Addition, Subtraction, Multiplication, Division. Display all results using console.log().
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
console.log("Addition = " + (num1 + num2));
console.log("Subtraction = " + (num1 - num2));
console.log("Multiplication = " + (num1 * num2));
console.log("Division = " + (num1 / num2));
