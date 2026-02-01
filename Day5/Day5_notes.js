// 1. Introduction to Loops
JavaScript

// Example 1: Printing "Hello" 100 times using a for loop
for (let i_intro = 0; i_intro < 100; i_intro++) {
  console.log("Hello");
}


// 2. The for Loop
JavaScript

// Example 1: Print numbers from 1 to 5
for (let i_for1 = 1; i_for1 <= 5; i_for1++) {
  console.log(i_for1);
}

// Example 2: Print odd numbers from 1 to 15
for (let i_for2 = 1; i_for2 <= 15; i_for2 += 2) {
  console.log(i_for2);
}

// Example 3: Print even numbers from 2 to 10
for (let i_for3 = 2; i_for3 <= 10; i_for3 += 2) {
  console.log(i_for3);
}

// Example 4: Multiplication table of 5
for (let i_for4 = 1; i_for4 <= 10; i_for4++) {
  console.log(`5 x ${i_for4} = ${5 * i_for4}`);
}

// Example 5: Countdown from 10 to 1
for (let i_for5 = 10; i_for5 >= 1; i_for5--) {
  console.log(i_for5);
}
console.log("Blast off!");


// 3. Infinite Loops (Corrected Versions)
JavaScript

// Example 1: Proper increment
for (let i_fixed1 = 1; i_fixed1 <= 5; i_fixed1++) {
  console.log(i_fixed1);
}

// Example 2: Correct countdown
for (let i_fixed2 = 10; i_fixed2 >= 0; i_fixed2--) {
  console.log(i_fixed2);
}

// Example 3: Fixed while loop
let count_fixed = 0;
while (count_fixed < 5) {
  console.log(count_fixed);
  count_fixed++;
}


// 4. Nested for Loops
JavaScript

// Example 1: Basic nested loop
for (let i_nest1 = 1; i_nest1 <= 3; i_nest1++) {
  console.log(`Outer loop: ${i_nest1}`);
  for (let j_nest1 = 1; j_nest1 <= 3; j_nest1++) {
    console.log(`  Inner loop: ${j_nest1}`);
  }
}

// Example 2: Multiplication table (1 to 5)
for (let i_nest2 = 1; i_nest2 <= 5; i_nest2++) {
  let row = "";
  for (let j_nest2 = 1; j_nest2 <= 5; j_nest2++) {
    row += (i_nest2 * j_nest2) + "\t";
  }
  console.log(row);
}

// Example 3: Right triangle pattern
for (let i_nest3 = 1; i_nest3 <= 5; i_nest3++) {
  let pattern = "";
  for (let j_nest3 = 1; j_nest3 <= i_nest3; j_nest3++) {
    pattern += "*";
  }
  console.log(pattern);
}

// Example 4: Number grid
for (let row = 1; row <= 4; row++) {
  let line = "";
  for (let col = 1; col <= 4; col++) {
    line += `(${row},${col}) `;
  }
  console.log(line);
}

// Example 5: Inverted triangle
for (let i_nest5 = 5; i_nest5 >= 1; i_nest5--) {
  let pattern = "";
  for (let j_nest5 = 1; j_nest5 <= i_nest5; j_nest5++) {
    pattern += "*";
  }
  console.log(pattern);
}


// 5. The while Loop
JavaScript

// Example 1: Count from 1 to 5
let i_while1 = 1;
while (i_while1 <= 5) {
  console.log(i_while1);
  i_while1++;
}

// Example 2: Sum numbers until total reaches 50
let sum_while2 = 0;
let num_while2 = 1;
while (sum_while2 < 50) {
  sum_while2 += num_while2;
  console.log(`Added ${num_while2}, sum is ${sum_while2}`);
  num_while2++;
}
console.log(`Final sum: ${sum_while2}`);

// Example 3: Password validation
let password_while3 = "";
let attempts_while3 = 0;
while (password_while3 !== "secret123" && attempts_while3 < 3) {
  password_while3 = prompt("Enter password:");
  attempts_while3++;
  if (password_while3 === "secret123") {
    console.log("Access granted!");
  } else if (attempts_while3 < 3) {
    console.log("Wrong password, try again");
  } else {
    console.log("Access denied");
  }
}

// Example 4: Halving a number
let number_while4 = 1000;
while (number_while4 > 1) {
  number_while4 /= 2;
  console.log(number_while4);
}

// Example 5: First power of 2 greater than target
let target = 1000;
let power = 1;
let exponent = 0;
while (power <= target) {
  exponent++;
  power = 2 ** exponent;
}
console.log(`2^${exponent} = ${power}`);


// 6. The do...while Loop
JavaScript

// Example 1: Menu system
let choice;
do {
  console.log("1. Play");
  console.log("2. Settings");
  console.log("3. Exit");
  choice = prompt("Enter choice:");
  if (choice === "1") console.log("Starting game...");
  else if (choice === "2") console.log("Opening settings...");
} while (choice !== "3");
console.log("Goodbye!");

// Example 2: Dice roll until 6
let roll;
let attempts = 0;
do {
  roll = Math.floor(Math.random() * 6) + 1;
  attempts++;
  console.log(`Roll ${attempts}: ${roll}`);
} while (roll !== 6);

// Example 3: Input validation
let number;
do {
  number = Number(prompt("Enter a positive number:"));
} while (number <= 0 || isNaN(number));
console.log(`You entered ${number}`);


// 7. Loop Control: break and continue
JavaScript

// Example 1: First number divisible by 7
for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    console.log(i);
    break;
  }
}

// Example 2: Skip number 3
for (let i = 0; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i);
}

// Example 3: Print even numbers only
for (let i = 1; i <= 10; i++) {
  if (i % 2 !== 0) continue;
  console.log(i);
}


// 8. Iterating Over Arrays
JavaScript

// Example 1: Print array elements
let cities = ["London", "Paris", "Tokyo"];
for (let i = 0; i < cities.length; i++) {
  console.log(cities[i]);
}

// Example 2: Find maximum number
let numbers = [23, 67, 12, 89];
let max = numbers[0];
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) max = numbers[i];
}
console.log(max);

// Example 3: 2D array iteration
let teams = [["Alice", "Bob"], ["Charlie", "David"]];
for (let team of teams) {
  for (let member of team) {
    console.log(member);
  }
}


// 9. The for...of Loop
JavaScript

// Example 1: Iterate array
let colors = ["Red", "Blue", "Green"];
for (let color of colors) {
  console.log(color);
}

// Example 2: Iterate string
let word = "JavaScript";
for (let char of word) {
  console.log(char);
}


// 10. Practical Application: Guessing Game
JavaScript

// Example: Number guessing game
let secret = Math.floor(Math.random() * 10) + 1;
let guess = 0;
while (guess !== secret) {
  guess = Number(prompt("Guess number (1-10):"));
  if (guess === secret) {
    console.log("Correct!");
  } else {
    console.log("Try again");
  }
}
