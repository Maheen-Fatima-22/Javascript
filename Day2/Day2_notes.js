// 1. Identifier Rules JavaScript
// Topic: Identifier Characters & Formatting
// Example 1: Valid Identifiers
let userName123;
let _privateVariable_1;
let $specialValue_1;
let totalAMOUNT_1;

// Example 2: Invalid Space Alternatives
let userName_2; // camelCase
let user_name_2; // underscores

// Example 3: Starting Characters
let age_3; // Starts with letter
let _private_3; // Starts with underscore
let $price_3; // Starts with dollar sign

// Topic: Case Sensitivity
// Example 4: Four Different Variables
let userAge_4 = 25;
let userage_4 = 30;
let UserAge_4 = 35;
let USERAGE_4 = 40;

// Topic: Reserved Word Alternatives
// Example 5: Avoiding Keywords
let letVariable_5 = 10;
let ifCondition_5 = 20;
let functionName_5 = 30;


// 2. Naming Conventions
// JavaScript

// Topic: camelCase (Standard)
// Example 1: Variables and Functions
let userName_6 = "Alice";
let totalPrice_6 = 99.99;
let isLoggedIn_6 = true;
let calculateTotalCost_6 = function() {};

// Topic: snake_case (API/Database Style)
// Example 2: Underline separation
let user_name_7 = "Alice";
let total_price_7 = 99.99;

// Topic: PascalCase (Classes/Components)
// Example 3: Every word capitalized
class UserAccount_8 {
  constructor(name) {
    this.name = name;
  }
}
function UserProfile_8() {
  return "Profile";
}

// Topic: SCREAMING_SNAKE_CASE (Constants)
// Example 4: All caps
const MAX_LOGIN_ATTEMPTS_9 = 3;
const API_KEY_9 = "abc123xyz";
const PI_9 = 3.14159;


// 3. Booleans and Dynamic Typing
// JavaScript

// Topic: Boolean States
// Example 1: Basic Usage
let isLoggedIn_10 = true;
let hasPermission_10 = true;

// Topic: Comparison Expressions
// Example 2: Evaluations
let age_11 = 20;
let isAdult_11 = age_11 >= 18;

// Topic: Dynamic Typing Flexibility
// Example 3: Changing types
let dynamicVar_12 = 5;      // number
dynamicVar_12 = "hello";   // string
dynamicVar_12 = true;      // boolean


// 4. Strings in JavaScript
// JavaScript

// Topic: String Quotes
// Example 1: Three ways to declare
let firstName_13 = 'Alice';   // Single
let lastName_13 = "Smith";    // Double
let greeting_13 = `Hello`;    // Backtick

// Topic: Escape Sequences
// Example 2: Special Characters
let newLine_14 = "First line\nSecond line";
let tabLine_14 = "Name:\tAlice";

// Topic: Indexing and Properties
// Example 3: Accessing data
let city_15 = "London";
let firstChar_15 = city_15[0]; // "L"
let strLen_15 = city_15.length; // 6

// Example 4: Immutability (Creating new strings)
let word_16 = "Hello";
let newWord_16 = "J" + word_16.slice(1); // "Jello"


// 5. String Concatenation and Template Literals
// JavaScript

// Topic: Concatenation (+)
// Example 1: Joining values
let fName_17 = "Alice";
let lName_17 = "Smith";
let full_17 = fName_17 + " " + lName_17;

// Example 2: String + Number
let score_18 = 100;
let msg_18 = "Your score is: " + score_18;

// Topic: Template Literals (${ })
// Example 3: Interpolation
let user_19 = "Bob";
let points_19 = 1500;
let status_19 = `Player ${user_19} has ${points_19} points!`;

// Example 4: Multi-line Template
let multi_20 = `Line 1
Line 2
Line 3`;


// 6. Null vs Undefine JavaScript

// Topic: Undefined (Automatic)
// Example 1: Uninitialized
let score_21;
console.log(score_21); // undefined

// Topic: Null (Manual)
// Example 2: Intentional Empty
let winner_22 = "Alice";
winner_22 = null; // Resets value

// Example 3: Checking Both
let val_23 = null;
if (val_23 == null) {
  console.log("No value"); // true for null/undefined
}


// 7. Comparison Operators JavaScript

// Topic: Equality Comparison
// Example 1: Loose vs Strict
console.log(5 == "5");   // true
console.log(5 === "5");  // false

// Topic: String Comparison (ASCII)
// Example 2: Character values
console.log('a' > 'A');      // true (97 > 65)
console.log("10" < "2");     // true (string comparison "1" < "2")

// Topic: Case-Insensitive Check
// Example 3: Normalizing case
let strA_24 = "Apple";
let strB_24 = "apple";
console.log(strA_24.toLowerCase() === strB_24.toLowerCase()); // true
