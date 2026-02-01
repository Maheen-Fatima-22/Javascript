// 1. The if Statement
JavaScript

// Example 1: Driver's License Check
let driverAge_1 = 20;
if (driverAge_1 >= 18) {
  console.log("Eligible for a license.");
}
// Output: Eligible for a license.

// Example 2: Temperature Check
let temperature_1 = 35;
if (temperature_1 > 30) {
  console.log("It's hot outside!");
}
// Output: It's hot outside!

// Example 3: Password Validation
let password_1 = "secure123";
if (password_1.length >= 8) {
  console.log("Strong password");
}
// Output: Strong password


// 2. The else if Statement
JavaScript

// Example 1: Grading System
let score_2 = 75;
if (score_2 >= 90) {
  console.log("Grade: A+");
} else if (score_2 >= 75) {
  console.log("Grade: A");
} else if (score_2 >= 60) {
  console.log("Grade: B");
} else if (score_2 >= 33) {
  console.log("Grade: C");
}
// Output: Grade: A

// Example 2: Traffic Speed Check
let speed_2 = 85;
if (speed_2 > 100) {
  console.log("Severe speeding - Heavy fine");
} else if (speed_2 > 80) {
  console.log("Speeding - Warning");
} else if (speed_2 > 60) {
  console.log("Normal speed");
}
// Output: Speeding - Warning

// Example 3: Age Category
let age_2 = 35;
if (age_2 >= 60) {
  console.log("Senior citizen");
} else if (age_2 >= 18) {
  console.log("Adult");
} else if (age_2 >= 13) {
  console.log("Teenager");
}
// Output: Adult

// Important Note: Skipping conditions
let num_2 = 50;
if (num_2 > 10) {
  console.log("Greater than 10"); // This executes
} else if (num_2 > 30) {
  console.log("Greater than 30");
} else if (num_2 > 40) {
  console.log("Greater than 40");
}
// Output: Greater than 10


// 3. The else Statement
JavaScript

// Example 1: Voting Eligibility
let age_3 = 16;
if (age_3 >= 18) {
  console.log("You can vote");
} else {
  console.log("You cannot vote yet");
}
// Output: You cannot vote yet

// Example 2: Even or Odd
let number_3 = 7;
if (number_3 % 2 == 0) {
  console.log("Even number");
} else {
  console.log("Odd number");
}
// Output: Odd number

// Example 3: Complete Chain
let temperature_3 = 15;
if (temperature_3 > 30) {
  console.log("Hot");
} else if (temperature_3 > 20) {
  console.log("Warm");
} else if (temperature_3 > 10) {
  console.log("Cool");
} else {
  console.log("Cold");
}
// Output: Cool

// Example 4: Login System
let username_3 = "admin";
let password_3 = "1234";
if (username_3 == "admin" && password_3 == "1234") {
  console.log("Login successful!");
} else {
  console.log("Invalid credentials");
}
// Output: Login successful!


// 4. Nested Conditionals
JavaScript

// Example 1: Exam Results
let marks_4 = 85;
if (marks_4 >= 33) {
  if (marks_4 >= 80) {
    console.log("Outstanding");
  } else {
    console.log("Pass");
  }
} else {
  console.log("Better luck next time!");
}
// Output: Outstanding

// Example 2: Age and Ticket Pricing
let age_4 = 25;
let isStudent_4 = true;
if (age_4 < 18) {
  console.log("Child ticket: $5");
} else {
  if (isStudent_4) {
    console.log("Student ticket: $8");
  } else {
    console.log("Adult ticket: $12");
  }
}
// Output: Student ticket: $8

// Example 3: Number Classification
let num_4 = 15;
if (num_4 > 0) {
  if (num_4 % 2 == 0) {
    console.log("Positive even number");
  } else {
    console.log("Positive odd number");
  }
} else if (num_4 < 0) {
  console.log("Negative number");
} else {
  console.log("Zero");
}
// Output: Positive odd number

// 5. Logical Operators
JavaScript

// Logical AND (&&)
// Example 1: Driver Eligibility
let age_5a = 25;
let hasLicense_5a = true;
if (age_5a >= 18 && hasLicense_5a) {
  console.log("Can drive");
} else {
  console.log("Cannot drive");
}
// Output: Can drive

// Example 2: Grade Range
let score_5a = 85;
if (score_5a >= 80 && score_5a <= 100) {
  console.log("Grade A");
}
// Output: Grade A

// Example 3: Login Validation
let username_5a = "admin";
let password_5a = "secret";
if (username_5a == "admin" && password_5a == "secret") {
  console.log("Access granted");
} else {
  console.log("Access denied");
}
// Output: Access granted

// Example 4: Weekend and Good Weather
let isWeekend_5a = true;
let isSunny_5a = true;
if (isWeekend_5a && isSunny_5a) {
  console.log("Let's go to the beach!");
}
// Output: Let's go to the beach!


// Logical OR (||)
// Example 1: Weekend Check
let day_5b = "Saturday";
if (day_5b == "Saturday" || day_5b == "Sunday") {
  console.log("It's the weekend!");
}
// Output: It's the weekend!

// Example 2: Free Admission
let age_5b = 65;
if (age_5b < 5 || age_5b > 60) {
  console.log("Free admission");
} else {
  console.log("Regular price");
}
// Output: Free admission

// Example 3: Holiday or Birthday
let isHoliday_5b = false;
let isBirthday_5b = true;
if (isHoliday_5b || isBirthday_5b) {
  console.log("Day off!");
}
// Output: Day off!

// Example 4: Emergency Contact
let isEmergency_5b = true;
let isVIP_5b = false;
if (isEmergency_5b || isVIP_5b) {
  console.log("Priority access");
}
// Output: Priority access


// Logical NOT (!)
// Example 1: Not Logged In
let isLoggedIn_5c = false;
if (!isLoggedIn_5c) {
  console.log("Please log in");
}
// Output: Please log in

// Example 2: Not a Weekend
let isWeekend_5c = false;
if (!isWeekend_5c) {
  console.log("Time to work!");
}
// Output: Time to work!

// Example 3: Inverting Conditions
console.log(!(5 > 3));   // false
console.log(!(10 < 2));  // true
console.log(!true);      // false
console.log(!false);     // true

// Example 4: Not Empty
let username_5c = "";
if (!username_5c) {
  console.log("Username is required");
}
// Output: Username is required


// Combining Logical Operators
JavaScript

// Example 1: Voting Eligibility
let age_5d = 25;
let isCitizen_5d = true;
let hasVoted_5d = false;
if (age_5d >= 18 && isCitizen_5d && !hasVoted_5d) {
  console.log("Eligible to vote");
}
// Output: Eligible to vote

// Example 2: Discount Eligibility
let age_5e = 70;
let isStudent_5e = false;
if (age_5e > 60 || isStudent_5e) {
  console.log("10% discount applies");
}
// Output: 10% discount applies

// Example 3: Access Control
let isAdmin_5f = false;
let isModerator_5f = true;
let isOwner_5f = false;
if (isAdmin_5f || isModerator_5f || isOwner_5f) {
  console.log("Access granted");
}
// Output: Access granted

// Example 4: Complex Validation
let temperature_5g = 25;
let isRaining_5g = false;
if ((temperature_5g > 20 && temperature_5g < 30) && !isRaining_5g) {
  console.log("Perfect weather for a picnic!");
}
// Output: Perfect weather for a picnic!


// 6. Truthy and Falsy Values
JavaScript

// Example 1: Checking Strings
let username_6 = "";
if (username_6) {
  console.log("Welcome, " + username_6);
} else {
  console.log("Please enter a username");
}
// Output: Please enter a username

// Example 2: Checking Numbers
let score_6 = 0;
if (score_6) {
  console.log("You have " + score_6 + " points");
} else {
  console.log("No points yet");
}
// Output: No points yet

// Example 3: Multiple Checks
if ("hello") {
  console.log("Truthy!");
}
if (0) {
  console.log("This won't run");
}
if ("") {
  console.log("This won't run");
}
if ([]) {
  console.log("Arrays are truthy!");
}
// Output: Truthy! Arrays are truthy!

// Example 4: Practical Use
let userInput_6 = prompt("Enter your name:");
if (userInput_6) {
  alert("Hello, " + userInput_6);
} else {
  alert("You didn't enter a name");
}


// 7. The Switch Statement
JavaScript

// Example 1: Traffic Light
let signal_7 = "yellow";
switch (signal_7) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Caution");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Invalid Signal");
}
// Output: Caution

// Example 2: Day of the Week
let day_7 = 3;
switch (day_7) {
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
  default:
    console.log("Weekend");
}
// Output: Wednesday

// Example 3: Multiple Cases for Same Code
let dayName_7 = "Saturday";
switch (dayName_7) {
  case "Saturday":
  case "Sunday":
    console.log("Weekend!");
    break;
  default:
    console.log("Weekday");
}
// Output: Weekend!

// Example 4: Grade Feedback
let grade_7 = "B";
switch (grade_7) {
  case "A":
    console.log("Excellent work!");
    break;
  case "B":
    console.log("Good job!");
    break;
  case "C":
    console.log("You passed");
    break;
  case "D":
    console.log("Needs improvement");
    break;
  case "F":
    console.log("Failed");
    break;
  default:
    console.log("Invalid grade");
}
// Output: Good job!

// Example 5: Fall-through without break
let signalFall_7 = "yellow";
switch (signalFall_7) {
  case "yellow":
    console.log("Caution");
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Invalid");
}
// Output: Caution, Go
