//REPL PATTERN
// Try this in the console:
1 + 2
// Output: 3
5 * 10
// Output: 50
"Hello" + " World"
// Output: "Hello World"


//dECLARING AND ASSING - VAR
// Creating a variable and assigning a value
let age = 23;
let name = "Tony Stark";
let isStudent = true;
// You can also declare without assigning (value will be undefined)
let score;
console.log(score); // Output: undefined
// Later assign a value
score = 95;
console.log(score); // Output: 95

//DATA TYPES
{
//1. NUMBERS
let age = 23; // Integer
let price = 99.99; // Decimal (floating-point)
let temperature = --15; // Negative number
let distance = 1.5e6; // Scientific notation (1,500,000)

// 2.string
let name = "Tony Stark"; // Double quotes
let greeting = 'Hello World'; // Single quotes
let message = `Welcome, ${name}`; // Template literals (backticks)
// Template literals allow embedded expressions
let age1 = 23;
let info = `I am ${age1} years old`; // Output: "I am 23 years old"

// 3.BOOLEAN
let isStudent = true;
let isLoggedIn = false;
let hasPermission = true;
// Often used in conditions
if (isStudent) {
console.log("Student discount applied!");
}

// 4.UNDEFINED
let score;
console.log(score); // Output: undefined
console.log(typeof score); // Output: "undefined"
// This is different from not declaring a variable at all
console.log(randomVar); // Error: randomVar is not defined

//5. NULL
let data = null; // Explicitly saying "this has no value right now"
// Common use case
let user = null; // No user logged in yet
// Later, when user logs in
user = { name: "Alice", id: 101 };

// 6. BIGINT
let bigNumber = 9007199254740991n; // Note the 'n' at the end
let huge = 12345678901234567890n;

//7. SYMBOL
let id1 = Symbol('id');
let id2 = Symbol('id');
console.log(id1===id2);

//typeof
console.log(typeof 25); // "number"
console.log(typeof "hello"); // "string"
console.log(typeof true); // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null); // "object" (this is a JavaScript quirk!)
console.log(typeof 123n); // "bigint"

//ARITHMETIC OP
// 1. ADDITION
let sum = 5 + 3; // 8
let result = 10 + 20 + 5; // 35

// 2. SUB
let difference = 10 - 3; // 7
let result1 = 50 - 25; // 25

//3.MULTIPLY
let product = 4 * 5; // 20
let area = 10 * 20; // 200

// DIV
let quotient = 20 / 4; // 5
let half = 10 / 2; // 5
let decimal = 7 / 2; // 3.5

//5.MODULO
let remainder = 12 % 5; // 2 (12 ÷ 5 = 2 remainder 2)
let check = 10 % 3; // 1 (10 ÷ 3 = 3 remainder 1)
let even = 8 % 2; // 0 (no remainder - 8 is even)
// Practical use: Check if a number is even or odd
let number = 7;
if (number % 2 === 0) {
console.log("Even");
} else {
console.log("Odd"); // This will execute
}

// 6.EXPONENTIATION
let squared = 5 ** 2; // 25 (5 squared)
let cubed = 2 ** 3; // 8 (2 cubed)
let power = 10 ** 3; // 1000 (10 to the power of 3)

//COMBINING OP
let result2 = 5 + 3 * 2; // 11 (not 16!)
// Multiplication happens first (operator precedence)
let complex2 = (5 + 3) * 2; // 16
// Parentheses force addition first

//STRING CONCAT WITH +
let firstName = "Tony";
let lastName = "Stark";
let fullName2 = firstName + " " + lastName; // "Tony Stark"
let age2 = 23;
let message2 = "I am " + age2 + " years old"; // "I am 23 years old"
console.log(fullName2);
console.log(message2);

//NAN
// Dividing zero by zero
let result11 = 0 / 0; // NaN
// Invalid mathematical operations
let result21 = Math.sqrt(--1); // NaN (square root of negative)
// Converting non-numeric strings to numbers
let result3 = Number("abc"); // NaN
let result4 = parseInt("hello"); // NaN
// Operations with undefined
let x;
let result5 = x * 5; // NaN

//NAN PROPAGATES
let x2 = NaN;
console.log(x2 + 1); // NaN
console.log(x2 * 5); // NaN
console.log(x2 / 2); // NaN
console.log(x2 -10); // NaN

//TYPEOF NAN - NUM
console.log(typeof NaN); // "number"
// This is a quirk of JavaScript!

// 3. NaN is Not Equal to Itself
console.log(NaN === NaN); // false
console.log(NaN == NaN); // false
// To check if a value is NaN, use:
console.log(isNaN(NaN)); // true
console.log(Number.isNaN(NaN)); // true (more reliable)

//CHECKING OFR NAN
let value = 0 / 0;
// Method 1: isNaN() - converts value to number first
console.log(isNaN(value)); // true
// Method 2: Number.isNaN() - doesn't convert (recommended)
console.log(Number.isNaN(value)); // true
// Why Number.isNaN() is better:
console.log(isNaN("hello")); // true (converts "hello" to number first)
console.log(Number.isNaN("hello")); // false (doesn't convert)
}
{
//ORDER PRECEDENCE
// Example 1: Multiplication before addition
let result1 = 5 + 3 * 2;
// Step 1: 3 * 2 = 6
// Step 2: 5 + 6 = 11
console.log(result1); // 11
// Example 2: Using parentheses to change order
let result2 = (5 + 3) * 2;
// Step 1: (5 + 3) = 8
// Step 2: 8 * 2 = 16
console.log(result2); // 16
// Example 3: Complex expression
let result3 = (5 + 2) / 7 + 1 * 2;
// Step 1: (5 + 2) = 7
// Step 2: 7 / 7 = 1
// Step 3: 1 * 2 = 2
// Step 4: 1 + 2 = 3
console.log(result3); // 3
// Example 4: Exponentiation has high precedence
let result4 = 2 + 3 ** 2;
// Step 1: 3 ** 2 = 9
// Step 2: 2 + 9 = 11
console.log(result4); // 11
// Example 5: Same precedence, left to right
let result5 = 10 / 2 * 3;
// Step 1: 10 / 2 = 5 (left to right)
// Step 2: 5 * 3 = 15
console.log(result5); // 15
}
{
//ASSIGNMENT OP(=)
//Addition Assignment (+=)
let age = 20;
age += 5; // Same as: age = age + 5
console.log(age); // 25
// Equivalent to:
let score = 100;
score = score + 50; // 150
// vs.
score += 50; // 150 (shorter!)

//SUB ASSIGNMENT(-=)
let balance = 1000;
balance -= 200; // Same as: balance = balance - 200
console.log(balance); // 800

//MULTIPLICATION ASSIGNMNET
let price = 50;
price *= 2; // Same as: price = price * 2
console.log(price); // 100


let total = 100;
total /= 4; // Same as: total = total / 4
console.log(total); // 25


let number = 17;
number %= 5; // Same as: number = number % 5
console.log(number); // 2


let base = 2;
base **= 3; // Same as: base = base ** 3
console.log(base); // 8


// Accumulating a total
let total2 = 0;
2 += 100; // Add first item
total2 += 250; // Add second item
total2 += 75; // Add third item
console.log(total2); // 425
// Doubling a value multiple times
let value = 5;
value *= 2; // 10
value *= 2; // 20
value *= 2; // 40
}
{
//UNARY OP
// Increment Operator (++)
// Post-increment (variable++)
let count = 5;
let result = count++;
console.log(result); // 5 (uses old value)
console.log(count); // 6 (now incremented)
// Step by step:
// 1. result = count (result gets 5)
// 2. count = count + 1 (count becomes 6)

// Pre-increment (++variable)
let count2 = 5;
let result45 = ++count;
console.log(result45); // 6 (uses new value)
console.log(count2); // 6 (incremented)
// Step by step:
// 1. count = count + 1 (count becomes 6)
// 2. result = count (result gets 6)

// Decrement Operator (--)
// Post-decrement (variable--)
let score = 10;
let result23 = score--;
console.log(result23); // 10 (old value)
console.log(score); // 9 (decremented)

// Pre-decrement (--variable)
let score1 = 10;
let result4 = --score;
console.log(result4); // 9 (new value)
console.log(score1); // 9 (decremented)
}