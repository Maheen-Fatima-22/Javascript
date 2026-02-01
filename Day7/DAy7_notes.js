// ===============================
// Day 7 – Functions in JavaScript
// ===============================


// 1. Introduction to Functions
JavaScript

// Example 1: Basic function definition and call
function sayHello() {
  console.log("Hello, World!");
}
sayHello();

// Example 2: Simple greeting function
function greet() {
  console.log("Welcome to JavaScript!");
}
greet();
greet();

// Example 3: Display a message
function showMessage() {
  console.log("Learning functions is fun!");
}
showMessage();

// Example 4: Multiple statements in one function
function introduction() {
  console.log("My name is JavaScript");
  console.log("I was created in 1995");
  console.log("I run in browsers");
}
introduction();


// 2. Functions with Arguments
JavaScript

// Example 1: One argument
function greetUser(name) {
  console.log("Hello, " + name + "!");
}
greetUser("Alice");
greetUser("Bob");

// Example 2: Two arguments
function printFullName(firstName, lastName) {
  console.log(firstName + " " + lastName);
}
printFullName("John", "Doe");

// Example 3: Addition function
function add(a, b) {
  console.log(a + b);
}
add(5, 10);
add(20, 30);

// Example 4: Square of a number
function square(num) {
  console.log(num * num);
}
square(4);
square(9);

// Example 5: Product of three numbers
function multiply(a, b, c) {
  console.log(a * b * c);
}
multiply(2, 3, 4);


// 3. The return Keyword
JavaScript

// Example 1: Returning sum
function sum(a, b) {
  return a + b;
}
let result = sum(5, 10);
console.log(result);

// Example 2: Average of numbers
function average(a, b, c) {
  return (a + b + c) / 3;
}
console.log(average(10, 20, 30));

// Example 3: Returning formatted name
function formatName(first, last) {
  return first + " " + last;
}
let fullName = formatName("Alice", "Smith");
console.log("Welcome, " + fullName);

// Example 4: Boolean return (even/odd)
function isEven(num) {
  return num % 2 === 0;
}
console.log(isEven(4));
console.log(isEven(7));

// Example 5: Early return
function checkAge(age) {
  if (age < 18) {
    return "Minor";
  }
  return "Adult";
}
console.log(checkAge(15));
console.log(checkAge(21));


// 4. Function Scope
JavaScript

// Example 1: Global scope
let globalVar = "I am global";
function testGlobal() {
  console.log(globalVar);
}
testGlobal();
console.log(globalVar);

// Example 2: Local (function) scope
function testLocal() {
  let localVar = "I am local";
  console.log(localVar);
}
testLocal();

// Example 3: Variable shadowing
let nameGlobal = "Global";
function shadow() {
  let nameLocal = "Local";
  console.log(nameLocal);
}
shadow();
console.log(nameGlobal);

// Example 4: Nested function scope
function outer() {
  let outerVal = "Outer";
  function inner() {
    console.log(outerVal);
  }
  inner();
}
outer();

// Example 5: Function arguments are local
function testArgScope(x) {
  console.log(x);
}
testArgScope(10);


// 5. Function Expressions
JavaScript

// Example 1: Addition using expression
const addExp = function (a, b) {
  return a + b;
};
console.log(addExp(5, 5));

// Example 2: Greeting expression
const greetExp = function (name) {
  console.log("Hello " + name);
};
greetExp("Alice");

// Example 3: Square expression
const squareExp = function (n) {
  return n * n;
};
console.log(squareExp(4));

// Example 4: Format price
const formatPrice = function (amount) {
  return "$" + amount.toFixed(2);
};
console.log(formatPrice(99.9));

// Example 5: Functions inside array
const funcs = [
  function () { return "Func 1"; },
  function () { return "Func 2"; }
];
console.log(funcs[0]());
console.log(funcs[1]());


// 6. Objects with Methods
JavaScript

// Example 1: Calculator object
const calculator = {
  add(a, b) {
    return a + b;
  },
  multiply(a, b) {
    return a * b;
  }
};
console.log(calculator.add(5, 10));
console.log(calculator.multiply(4, 7));

// Example 2: Person object
const person = {
  name: "Alice",
  greet() {
    console.log("Hello, I am " + this.name);
  },
  sayAge(age) {
    console.log("I am " + age + " years old");
  }
};
person.greet();
person.sayAge(25);

// Example 3: Bank account
const account = {
  balance: 1000,
  deposit(amount) {
    this.balance += amount;
    console.log("New balance: " + this.balance);
  },
  withdraw(amount) {
    this.balance -= amount;
    console.log("New balance: " + this.balance);
  }
};
account.deposit(500);
account.withdraw(200);

// Example 4: String formatter
const formatter = {
  toUpper(str) {
    return str.toUpperCase();
  },
  toLower(str) {
    return str.toLowerCase();
  },
  trim(str) {
    return str.trim();
  }
};
console.log(formatter.toUpper("hello"));
console.log(formatter.toLower("WORLD"));
console.log(formatter.trim(" spaces "));

// Example 5: Counter object
const counter = {
  count: 0,
  increment() {
    this.count++;
    return this.count;
  },
  decrement() {
    this.count--;
    return this.count;
  }
};
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.decrement());
