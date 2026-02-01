// JAVASCRIPT DAY 3 – ASSIGNMENT


// PART A: IF-ELSE STATEMENTS

// Problem 1: Number Sign
let numCheck1 = -5;

if (numCheck1 > 0) {
  console.log("Positive number");
} else if (numCheck1 < 0) {
  console.log("Negative number");
} else {
  console.log("Zero");
}

// Problem 2: Eligible for License
let ageCheck1 = 17;

if (ageCheck1 >= 18) {
  console.log("Eligible for license");
} else {
  console.log("Not eligible for license");
}

// Problem 3: Grade Calculator
let marksCheck1 = 85;

if (marksCheck1 >= 90) {
  console.log("Grade: A");
} else if (marksCheck1 >= 80) {
  console.log("Grade: B");
} else if (marksCheck1 >= 70) {
  console.log("Grade: C");
} else if (marksCheck1 >= 60) {
  console.log("Grade: D");
} else {
  console.log("Grade: F");
}


// PART B: LOGICAL OPERATORS

// Problem 4: Login System
let username1 = "admin";
let password1 = "12345";

if (username1 === "admin" && password1 === "12345") {
  console.log("Login successful");
} else {
  console.log("Login failed");
}

// Problem 5: Weekend Check
let dayCheck1 = "Monday";

if (dayCheck1 === "Saturday" || dayCheck1 === "Sunday") {
  console.log("Weekend");
} else {
  console.log("Weekday");
}

// Problem 6: Ticket Pricing
let ageTicket1 = 25;
let ticketPrice1;

if (ageTicket1 < 12) {
  ticketPrice1 = 5;
} else if (ageTicket1 >= 12 && ageTicket1 < 60) {
  ticketPrice1 = 8;
} else {
  ticketPrice1 = 6;
}

console.log(`Ticket price: $${ticketPrice1}`);

// Problem 7: Free Shipping
let orderTotal1 = 40;
let isPremium1 = true;

if (orderTotal1 > 50 || isPremium1) {
  console.log("Free shipping");
} else {
  console.log("Shipping charges apply");
}


// PART C: NESTED CONDITIONALS

// Problem 8: Pass or Fail with Distinction
let examMarks1 = 60;

if (examMarks1 >= 33) {
  if (examMarks1 >= 80) {
    console.log("Pass with distinction");
  } else {
    console.log("Pass");
  }
} else {
  console.log("Fail");
}

// Problem 9: Temperature and Rain
let temperature1 = 25;
let isRaining1 = false;

if (temperature1 > 30) {
  console.log("Hot day");
} else if (temperature1 >= 20 && temperature1 <= 30) {
  if (isRaining1) {
    console.log("Pleasant but rainy");
  } else {
    console.log("Perfect weather");
  }
} else {
  console.log("Cold day");
}


// PART D: SWITCH STATEMENT

// Problem 10: Day of Week
let dayNum1 = 3;

switch (dayNum1) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day");
}

// Problem 11: Traffic Light
let signal1 = "yellow";

switch (signal1) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Slow down");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Invalid signal");
}

// Problem 12: Month to Season
let month1 = 7;

switch (month1) {
  case 12:
  case 1:
  case 2:
    console.log("Winter");
    break;
  case 3:
  case 4:
  case 5:
    console.log("Spring");
    break;
  case 6:
  case 7:
  case 8:
    console.log("Summer");
    break;
  case 9:
  case 10:
  case 11:
    console.log("Fall");
    break;
  default:
    console.log("Invalid month");
}


// PART E: TRUTHY AND FALSY

// Problem 13: Username Check
let usernameCheck2 = "";

if (usernameCheck2) {
  console.log(`Welcome ${usernameCheck2}`);
} else {
  console.log("Please enter a username");
}

// Problem 14: Score Check
let scoreCheck2 = 0;

if (scoreCheck2) {
  console.log(scoreCheck2);
} else {
  console.log("No score yet");
}


// PART F: COMBINING EVERYTHING

// Problem 15: Voting Eligibility
let voterAge1 = 20;
let isCitizen1 = true;
let hasVoted1 = false;

if (voterAge1 >= 18 && isCitizen1 && !hasVoted1) {
  console.log("You can vote");
} else {
  console.log("You cannot vote");
}

// Problem 16: Discount Calculator
let totalAmount1 = 120;
let isPremium2 = false;
let finalAmount1 = totalAmount1;

if (isPremium2) {
  finalAmount1 -= totalAmount1 * 0.2;
} else if (totalAmount1 > 100) {
  finalAmount1 -= totalAmount1 * 0.15;
} else if (totalAmount1 > 50) {
  finalAmount1 -= totalAmount1 * 0.1;
}

console.log(`Final amount: ${finalAmount1}`);

// Problem 17: Number Checker
let fizzNum1 = 15;

if (fizzNum1 % 3 === 0 && fizzNum1 % 5 === 0) {
  console.log("FizzBuzz");
} else if (fizzNum1 % 3 === 0) {
  console.log("Fizz");
} else if (fizzNum1 % 5 === 0) {
  console.log("Buzz");
} else {
  console.log(fizzNum1);
}


// PART G: USER INTERACTION
// Note: These work in browser, not VS Code terminal

// Problem 18: Age Input
// let ageInput1 = Number(prompt("Enter your age"));
// if (ageInput1 >= 18) {
//   alert("You can vote");
// } else {
//   alert("You cannot vote");
// }

// Problem 19: Simple Calculator
// let numA1 = Number(prompt("Enter first number"));
// let numB1 = Number(prompt("Enter second number"));
// let operator1 = prompt("Enter operator");

// switch (operator1) {
//   case "+":
//     alert(numA1 + numB1);
//     break;
//   case "-":
//     alert(numA1 - numB1);
//     break;
//   case "*":
//     alert(numA1 * numB1);
//     break;
//   case "/":
//     alert(numA1 / numB1);
//     break;
//   default:
//     alert("Invalid operator");
// }

// Problem 20: Number Guessing Game
// let secretNum1 = 7;
// let guess1 = Number(prompt("Guess the number"));

// if (guess1 === secretNum1) {
//   alert("Congratulations!");
// } else if (guess1 > secretNum1) {
//   alert("Too high!");
// } else {
//   alert("Too low!");
// }


// PART H: CHALLENGE PROBLEMS

// Problem 21: Golden String
let strCheck1 = "Amazing";

if ((strCheck1[0] === "A" || strCheck1[0] === "a") && strCheck1.length > 5) {
  console.log("Golden string");
} else {
  console.log("Not a golden string");
}

// Problem 22: Largest of Three
let numA2 = 45;
let numB2 = 67;
let numC2 = 52;

let largestNum1;

if (numA2 >= numB2 && numA2 >= numC2) {
  largestNum1 = numA2;
} else if (numB2 >= numA2 && numB2 >= numC2) {
  largestNum1 = numB2;
} else {
  largestNum1 = numC2;
}

console.log(`Largest: ${largestNum1}`);

// Problem 23: Quarterly Months
let quarter1 = 2;

switch (quarter1) {
  case 1:
    console.log("January, February, March");
    break;
  case 2:
    console.log("April, May, June");
    break;
  case 3:
    console.log("July, August, September");
    break;
  case 4:
    console.log("October, November, December");
    break;
  default:
    console.log("Invalid quarter");
}

// Problem 24: Divisibility by 10
// let checkNum1 = Number(prompt("Enter a number"));
// if (checkNum1 % 10 === 0) {
//   console.log("Good");
// } else {
//   console.log("Bad");
// }

// Problem 25: Multiple of 7
let numSeven1 = 14;

if (numSeven1 % 7 === 0 && numSeven1 % 2 === 0) {
  console.log("Special number");
} else if (numSeven1 % 7 === 0) {
  console.log("Lucky number");
} else {
  console.log("Regular number");
}