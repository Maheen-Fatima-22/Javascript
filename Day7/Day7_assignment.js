//Question 1
function printTPattern(pattern){
    let row="";
    for(i=1; i<=5; i++){
        for(j=1; j<=i; j++){
        }
        console.log(row+= pattern + " "); 
    }
}
printTPattern("*");

//Q2. Create a function called studentInfo that prints:
// "Name: John Doe"
// "Age: 20"
// "Course: JavaScript"
// Each on a separate line.
function studentInfo(Name, age, course){
    console.log("Name: ", Name);
    console.log("Age: ", age);
    console.log("course: ", course);
}
studentInfo("Maheen",18,"Full Stack");

{//Section 2: Functions with Arguments
//Q1. Create a function called multiplyThree that accepts three numbers as arguments and prints their product.
function multiplyThree(a,b,c){
    let multiply=a*b*c;
    console.log(`The multiply of ${a}, ${b} and ${c} is: `, multiply);
}
multiplyThree(2,3,4);
multiplyThree(1,2,3);
}

//Q2. Create a function called isEligibleToVote that accepts a person's name and age, then prints whether they are
// eligible to vote (age 18 or above).
function isEligibleToVote(name,age){
    if(age<18){
        console.log(`${name} is not eligible to vote`);
    }else{
        console.log(`${name} is eligible to vote`);
    }
}
isEligibleToVote("Maheen",18)
isEligibleToVote("Faizan",15)

//SECTION 3; THE RETURN KEYWORD
//Q1. Create a function called findLargest that accepts two numbers and returns the larger one. Then store the
// result in a variable and print it.
function findLargest(a,b){
    if(a>b){
        return a;
    }else{
        return b;
    }
}
let max=findLargest(500,50);
console.log("Max num is:",max);

//Q2. Create a function called calculateDiscount that accepts an original price and discount percentage, then
// returns the final price after discount.
function calculateDiscount(originalPrice, discountRate){
    let discountPercentage=discountRate/100;
    let discountValue= originalPrice*discountPercentage; //20
    return originalPrice-discountValue;
}
let finalPrice=calculateDiscount(200,10);
console.log(finalPrice);
let salePrice=calculateDiscount(10000,75);
console.log(salePrice);

// Section 4: Understanding Scope
// Q1. Predict the output of the following code and explain why:
let x=10;
function test(){
    let x=20;
    console.log("in console",x);
}
test();
console.log("out console:", x);

//Q2. Fix the error in the following code:
let result = 100;
function calculate(){
    let result = 100;
}
calculate();
console.log(result);

//section 5: Lexical Scope
// //Q1. Create a function called outer that has a variable message = "Hello" . Inside outer , create another function
// called inner that prints the message variable. Call both functions appropriately.
function outer(){
    let message="Hello";
    function inner(){
        console.log(message);
    }
    inner();
}
outer();

//SEC 6: FUNCTION EXPRESSION
let divide=function(a,b){
    return a/b;
}
console.log(divide(4,2));

// //Q2. Create a function expression called celsiusToFahrenheit that converts Celsius to Fahrenheit using the
// formula: (celsius * 9/5) + 32 . Then use it to convert 25°C to Fahrenheit.
let celsiusToFahrenheit=function(celsius){
    console.log("given celsius is:",celsius);
    return (celsius * 9/5) + 32;
}
console.log(celsiusToFahrenheit(40));

//Section 7: Higher-Order Functions
// Q1. Create a higher-order function called executeOperation that accepts two numbers and a function, then
// returns the result of calling that function with the two numbers.
function executeOperation(a, b, newfunc){
    return newfunc(a,b);
}
const add=(a, b)=> a + b;
const sub=(a, b)=>a - b;
console.log(executeOperation(4,2,add));
console.log(executeOperation(4,2,sub));

//Q2. Create a higher-order function called repeat that accepts a function and a number n, then calls that function n times.
function repeat(repeatTimes, funcName){
    for(i=1; i<=repeatTimes; i++){
        funcName();
    }
}
const sayHello =()=> console.log("Hello!");

repeat(5, sayHello);