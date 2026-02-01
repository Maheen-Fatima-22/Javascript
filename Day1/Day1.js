//Part A: Variable Declaration and Data Types (20 points)
//Problem 1
let firstName="Maheen";
let age=18;
let isStudent=true;
let favColor="Red";
let mySiblings=2;
//Problem 2
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof favColor);
console.log(typeof mySiblings);
//Probem 3
let score;
console.log(score);
console.log(typeof score);
let winner=null;
console.log(winner);
console.log(typeof winner);
//The variable 'score' is undefined whereas 'winner' is null and type is 'object'. The nulll value is kept on hold to store the sufficient related value and its intentionally kept null, whereas the undefined will take the space to store other things in memory, its by mistake have kept empty.
//Problem 4
let firstname="Maheen";
let lastname="Fatima";
let fullname=firstname+" "+lastname;
console.log("My full name is ",fullname);
//Problem 5
let a = "5";
let b = 3;
let result = a + b;
console.log(result);
console.log(typeof result);
//Prediction : 8
//Actual Output: 53
//Explanation: 5 is declared under "" and js interpreted as string and not number, therefpre we got output as 53 not 8.
//Part B: Arithmetic Operations (25 points)
//Problem 6
let num1=45;
let num2=12;
let sum=num1+num2;
console.log("Sum of", num1, "&" , num2, " =", sum);
let difference=num1-num2;
console.log("Difference of", num1, "&" , num2, " =", difference);
let product=num1*num2;
console.log("Product of", num1, "&" , num2, " =", product);
let quotient=num1/num2;
console.log("Quotient of", num1, "&" , num2, " =", quotient);
let remainder=num1%num2;
console.log("Remainder of", num1, "&" , num2, " =", remainder);
//Problem 7
let celsius=25;
let fahrenheit=(celsius * 9/5)+32;
console.log( celsius, "degree celsius is equal to ", fahrenheit, "Fahrenheit");
//Problem 8
let radius=7;
circumference=2*Math.PI*radius;
area=Math.PI*(radius*radius);
console.log("Circumference of the circle:",circumference.toFixed(2));
console.log("Area of the circle:",area.toFixed(2));
//Problem 9
let notebookCost=3*45;
let penCost=2*15;
let backpackCost=850;
let subTotal=notebookCost+penCost+backpackCost;
let discount=subTotal*0.10;
let finTotal=subTotal-discount;
console.log("Subtotal:",subTotal);
console.log("10% of on subtotal:",discount);
console.log("Final total(after discount):",finTotal);
//Problem 10: Even or Odd Checker
let number=17;
if(number%2===0){
   console.log(`${number} is Even`);
} else{
    console.log(`${number} is odd`);
}
//Part C: Operator Precedence
//Problem 11: Predict the Output
// a)
let result1 = 10 + 5 * 2;
console.log(result1);
// Your prediction: 20
// Actual output: 20
// b)
let result2 = (10 + 5) * 2;
console.log(result2);
// Your prediction: 30
// Actual output: 30
// c)
let result3 = 20 / 4 + 3 * 2;
console.log(result3);
// Your prediction: 11
// Actual output: 11
// d)
let result4 = 2 ** 3 + 5;
console.log(result4);
// Your prediction: 13
// Actual output: 13
// e)
let result5 = (8 + 2) / 5 * 3;
console.log(result5);
// Your prediction: 0.666
// Actual output: 6
//Problem 12
let results = 10 + 20 * 5 / 3;
let results1 = ((10 + 20 ) * 5) / 3;
console.log(`Given code:(10 + 20 * 5 / 3):`, results);
console.log(`Corrected code(((10 + 20 ) * 5) / 3):`, results1);
//Problem 13: Create a Formula
let finalResult=((15+5)*3-10)/4;
console.log(finalResult);
//Part D: Assignment Operators
//Problem 14: Bank Account Simulation
let amt=5000;
console.log(amt);
amt+=15000;
console.log(amt);//20
amt-=8000;
console.log(amt);//12
amt+=5000;
console.log(amt);//17
amt-=3000;
console.log(amt);//14
//Problem 15: Compound Interest
let invest=100;
console.log(`investes Amount:`, invest);
console.log(`Year 1: amount:`, invest*=1.10);
console.log(`Year 2: amount:`, invest*=1.10);
console.log(`Year 3: amount:`, invest*=1.10);
//Part E: Increment and Decrement Operators
//Problem 16: Pre vs Post Increment
let x = 10;
let y = x++;
console.log("x:", x, "y:", y);
let a1 = 10;
let b1 = ++a;
console.log("a:", a1, "b:", b1);
//Predictions:
//First console.log - x: 10, y: 11
//Second console.log - a: 10, b: 10
//Actual Output
//First console.log - x: 11, y: 10
//Second console.log - a: 10, b: 10

// Problem 17: Countdown Timer
let countdown1 = 10;

// manual countdown using decrement
console.log(countdown1--);
console.log(countdown1--);
console.log(countdown1--);
console.log(countdown1--);
console.log(countdown1--);
console.log(countdown1--);
console.log(countdown1--);
console.log(countdown1--);
console.log(countdown1--);
console.log(countdown1--);


// Problem 16 continuation output explanation (asked in file)
let x1 = 10;
let y1 = x1++;
console.log("x:", x1, "y:", y1);
// First console.log → x: 11 , y: 10

let A1 = 10;
let B1 = ++a1;
console.log("a:", a1, "b:", b1);
// Second console.log → a: 11 , b: 11

// Explanation:
// post-increment uses old value first
// pre-increment increases value first


// Problem 18: The Tricky Problem
let nums1 = 5;
let newNum1 = nums1++;
// After this line → nums1 = 6, newNum1 = 5

newNum1 = ++nums1;
// After this line → num1 = 7, newNum1 = 7

console.log(nums1);
console.log(newNum1);


// PART F: WORKING WITH NaN

// Problem 19: Understanding NaN

let resultNaN1 = 0 / 0;
console.log(resultNaN1); // NaN

let resultNaN2 = "hello" * 5;
console.log(resultNaN2); // NaN

let resultNaN3 = NaN + 10;
console.log(resultNaN3); // NaN

let resultNaN4 = Math.sqrt(-1);
console.log(resultNaN4); // NaN

console.log(typeof NaN); // number


// Problem 20: Detecting NaN

let valueCheck1 = 100;
let valueCheck2 = "test" / 2;
let valueCheck3 = 0 / 0;
let valueCheck4 = "123";

console.log(Number.isNaN(valueCheck1)); // false
console.log(Number.isNaN(valueCheck2)); // true
console.log(Number.isNaN(valueCheck3)); // true
console.log(Number.isNaN(valueCheck4)); // false


// PART G: REAL-WORLD APPLICATIONS
// Problem 21: Grade Calculator

let math1 = 85;
let science1 = 92;
let english1 = 78;
let history1 = 88;
let computer1 = 95;

let averageGrade1 =
  (math1 + science1 + english1 + history1 + computer1) / 5;

console.log(`Your average grade is: ${averageGrade1}`);


// Problem 22: Age Calculator

let currentYear1 = 2024;
let birthYear1 = 2002;

let ageNow1 = currentYear1 - birthYear1;

console.log(`In ${currentYear1}, you are ${ageNow1} years old`);


// PART H: CHALLENGE PROBLEMS

// Problem 23: Swap Values Without Third Variable

let swapA1 = 10;
let swapB1 = 20;

// swapping using arithmetic
swapA1 = swapA1 + swapB1;
swapB1 = swapA1 - swapB1;
swapA1 = swapA1 - swapB1;

console.log("a:", swapA1); // 20
console.log("b:", swapB1); // 10


// Problem 24: Digit Sum Calculator

let number1 = 456;

let firstDigit1 = Math.floor(number1 / 100);
let remaining1 = number1 % 100;
let secondDigit1 = Math.floor(remaining1 / 10);
let lastDigit1 = remaining1 % 10;

let digitSum1 = firstDigit1 + secondDigit1 + lastDigit1;

console.log("Sum of digits:", digitSum1);