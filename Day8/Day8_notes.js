// 1. The this Keyword
JavaScript

// Example 1: Student Object
const student = {
  name: "Alex",
  eng: 95,
  math: 93,
  phy: 97,
  getAvg() {
    let avg = (this.eng + this.math + this.phy) / 3;
    console.log(`${this.name} got avg marks = ${avg}`);
  }
};
student.getAvg();

// Example 2: Bank Account
const account = {
  holder: "Sarah",
  balance: 5000,
  deposit(amount) {
    this.balance += amount;
    console.log(`${this.holder} deposited $${amount}. New balance: $${this.balance}`);
  }
};
account.deposit(500);

// Example 3: Shopping Cart
const cart = {
  items: ["apple", "banana"],
  addItem(newItem) {
    this.items.push(newItem);
    console.log(`Added ${newItem}. Total items: ${this.items.length}`);
  }
};
cart.addItem("orange");

// Example 4: User Profile
const user = {
  firstName: "John",
  lastName: "Doe",
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }
};
console.log(user.getFullName());

// Example 5: Global context
console.log(this);
function globalFunc() {
  console.log(this);
}
globalFunc();


// 2. Error Handling (try–catch)
JavaScript

// Example 1: Basic try-catch
try {
  console.log(a);
} catch (err) {
  console.log("An error occurred: variable not found");
}

// Example 2: Handling error object
try {
  let num = 10;
  num.toUpperCase();
} catch (e) {
  console.log("Error type:", e.name);
  console.log("Error message:", e.message);
}

// Example 3: try-catch with no error
try {
  console.log("Starting calculation...");
  let result = 10 + 20;
  console.log("Result:", result);
} catch (err) {
  console.log("This will not execute");
}

// Example 4: finally block
try {
  console.log("Connecting to database...");
  throw new Error("Connection failed");
} catch (err) {
  console.log("Error:", err.message);
} finally {
  console.log("Closing connection");
}

// Example 5: User input validation
function checkAge(age) {
  try {
    if (age < 0) throw "Age cannot be negative";
    if (age < 18) throw "Must be 18+";
    console.log("Access granted!");
  } catch (err) {
    console.log("Validation Error:", err);
  }
}
checkAge(-5);


// 3. Arrow Functions
JavaScript

// Example 1: Basic arrow function
const sum = (a, b) => {
  return a + b;
};
console.log(sum(5, 10));

// Example 2: Implicit return
const cube = n => n * n * n;
console.log(cube(3));

// Example 3: No parameters
const sayHello = () => console.log("Hello!");
sayHello();

// Example 4: Arrow function with array method
const nums = [1, 2, 3, 4, 5];
const squares = nums.map(n => n * n);
console.log(squares);

// Example 5: Multiple parameters
const greet = (name, greeting) => `${greeting}, ${name}!`;
console.log(greet("Alice", "Good morning"));


// 4. setTimeout and setInterval
JavaScript

// Example 1: setTimeout
console.log("Hi there!");
setTimeout(() => {
  console.log("This prints after 2 seconds");
}, 2000);
console.log("Welcome...");

// Example 2: setInterval
let count = 1;
const intervalId = setInterval(() => {
  console.log("Message", count);
  count++;
  if (count > 5) clearInterval(intervalId);
}, 1000);

// Example 3: setTimeout with function reference
function showWarning() {
  console.log("Warning: Time is up!");
}
setTimeout(showWarning, 3000);

// Example 4: Clearing timeout
const timerId = setTimeout(() => {
  console.log("This will never run");
}, 5000);
clearTimeout(timerId);


// 5. this with Arrow Functions
JavaScript

// Example 1: Arrow function preserves this
const userArrow1 = {
  name: "Alex",
  greet() {
    setTimeout(() => {
      console.log(`Hello ${this.name}`);
    }, 1000);
  }
};
userArrow1.greet();

// Example 2: Regular function loses this
const userArrow2 = {
  name: "Sarah",
  greet() {
    setTimeout(function () {
      console.log(`Hello ${this.name}`);
    }, 1000);
  }
};
userArrow2.greet();

// Example 3: Interval counter with arrow function
const counterArrow = {
  count: 0,
  start() {
    setInterval(() => {
      this.count++;
      console.log(this.count);
    }, 1000);
  }
};
// counterArrow.start();

// Example 4: When NOT to use arrow functions
const calculatorArrow = {
  value: 0,
  add: (num) => {
    this.value += num; // Does not work
  },
  subtract: function (num) {
    this.value -= num; // Works
  }
};
