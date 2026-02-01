// PART A: IDENTIFIERS AND NAMING

// Problem 1: Valid or Invalid Identifiers
// firstName → Valid
// 2ndPlace → Invalid
// user_email → Valid
// total--price → Invalid
// $amount → Valid
// my variable → Invalid
// _privateData → Valid
// let → Invalid

// Problem 2: Fix the Variable Names
let firstName1 = "Alice";
let firstPrize1 = 1000;
let totalCost1 = 250;
let userAge1 = 25;

// Problem 3: Naming Convention Practice
let userEmail1 = "john@example.com";
let isUserLoggedIn1 = true;
const maxAttempts1 = 3;
let studentGrade1 = 85;
let productPrice1 = 99.99;


// PART B: BOOLEANS AND DATA TYPES

// Problem 4: Boolean Practice
let isRaining1 = false;
let isAdult1 = true;
let isPasswordMatched1 = false;

// Problem 5: Dynamic Typing
let dynamicVar = 10;
console.log(typeof dynamicVar); // number

dynamicVar = "Hello";
console.log(typeof dynamicVar); // string

dynamicVar = true;
console.log(typeof dynamicVar); // boolean


// PART C: STRINGS AND INDEXING

// Problem 6: String Indexing
let language1 = "JavaScript";

console.log(language1[0]);
console.log(language1[4]);
console.log(language1[language1.length - 1]);
console.log(language1.length);

// Problem 7: String Creation
let messageStr1 = "Hello World";
let messageStr2 = 'It\'s a sunny day';
let messageStr3 = `He said, "Hello!"`;


// PART D: STRING CONCATENATION & TEMPLATE LITERALS

// Problem 8: String Concatenation
let fName1 = "John";
let lName1 = "Doe";

let fullName1 = fName1 + " " + lName1;
console.log(fullName1);

let greetingMsg1 = "Hello, " + fullName1 + "!";
console.log(greetingMsg1);

let age1 = 25;
let infoMsg1 = fName1 + " is " + age1 + " years old";
console.log(infoMsg1);

// Problem 9: Convert to Template Literals
let studentMessage1 = `Student ${fName1} scored ${age1} points.`;
console.log(studentMessage1);

let product1 = "Laptop";
let price1 = 999;
let quantity1 = 2;
let totalAmount1 = price1 * quantity1;

let receipt1 = `Item: ${product1}, Quantity: ${quantity1}, Total: $${totalAmount1}`;
console.log(receipt1);

let cityName1 = "Paris";
let temperature1 = 25;
let weather1 = `The temperature in ${cityName1} is ${temperature1} degrees.`;
console.log(weather1);

let hourOfDay1 = 14;
let userName1 = "Bob";
let greet1 = `Good ${hourOfDay1 < 12 ? "morning" : "afternoon"}, ${userName1}! It's ${hourOfDay1}:00.`;
console.log(greet1);


// PART E: NULL VS UNDEFINED

// Problem 11: Null vs Undefined
let score1;
console.log(score1); // undefined

let winner1 = null;
console.log(winner1); // null

let userObj1 = { name: "Alice" };
console.log(userObj1.age); // undefined


// PART F: COMPARISON OPERATORS

// Problem 12: Predict the Output
console.log(10 > 5);   // true
console.log(3 < 2);    // false
console.log(5 >= 5);   // true
console.log(8 <= 10);  // true
console.log(7 != 7);   // false
console.log(15 > 20);  // false


// PART G: LOOSE VS STRICT EQUALITY

// Problem 14: == vs ===
console.log(5 == 5);
console.log(5 === 5);
console.log(5 == "5");
console.log(5 === "5");
console.log(true == 1);
console.log(true === 1);
console.log(0 == false);
console.log(0 === false);

// Problem 15: Write Comparisons
let ageCheck1 = 18;
console.log(ageCheck1 >= 18);

let tempCheck1 = 30;
console.log(tempCheck1 > 25);

let scoreCheck1 = 75;
console.log(scoreCheck1 < 60);


// PART H: STRING COMPARISON

// Problem 16: Predict true or false
console.log('a' > 'A');
console.log('b' < 'c');
console.log('apple' < 'banana');
console.log('Z' < 'a');
console.log("10" < "2");

// Explanation:
// "10" < "2" is true because string comparison is done character by character,
// and '1' comes before '2' in ASCII values.

// Problem 17: Case Insensitive Comparison
let strA1 = "Hello";
let strB1 = "HELLO";

console.log(strA1.toLowerCase() === strB1.toLowerCase());


// PART I: PRACTICAL CHALLENGES

// Problem 18: User Greeting
let user2 = "Sarah";
let hour2 = 9;

let greeting2 = `Good morning, ${user2}!`;
console.log(greeting2);

// Problem 19: Age Checker
let userAge2 = 16;
let minimumAge2 = 18;

let isOldEnough2 = userAge2 >= minimumAge2;
console.log(isOldEnough2);

// Problem 20: Email Validator
let email1 = "alice@example.com";
let firstChar1 = email1[0];

let isValidEmailStart1 = firstChar1 >= 'a' && firstChar1 <= 'z';
console.log(isValidEmailStart1);

// Problem 21: String Builder
let productName2 = "Wireless Mouse";
let productPrice2 = 29.99;
let inStock2 = true;

let description2 = `Product: ${productName2} | Price: $${productPrice2} | In Stock: ${inStock2}`;
console.log(description2);

// Problem 22: Initial Generator
let first2 = "John";
let middle2 = "Robert";
let last2 = "Smith";

let initials2 = `${first2[0]}.${middle2[0]}.${last2[0]}.`;
console.log(initials2);


// PART J: DEBUGGING & PASSWORD VALIDATOR

// Problem 23 & 24: Fixed Code
let firstPlace1 = "Gold";
let userNameFixed1 = "Alice";
let totalCostFixed1 = 100;

let votingAge1 = 18;
if (votingAge1 === 18) {
  console.log("You can vote");
}

let fixedMessage1 = "It's a beautiful day";
console.log(fixedMessage1);

// Problem 25: Password Validator
let password1 = "Pass123";

let isLongEnough1 = password1.length >= 6;
let startsWithUppercase1 = password1[0] >= 'A' && password1[0] <= 'Z';
let endsWithNumber1 =
  password1[password1.length - 1] >= '0' &&
  password1[password1.length - 1] <= '9';

console.log("Password is long enough:", isLongEnough1);
console.log("Starts with uppercase:", startsWithUppercase1);
console.log("Ends with number:", endsWithNumber1);