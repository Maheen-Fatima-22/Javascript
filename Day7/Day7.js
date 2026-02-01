//Notes
//Ex 1: Simple Greet Function
function greet(){
    console.log("Welcome to Javascript");
}
greet();

//Ex 2:Display a Message
function display(){
    console.log("Learning functions is fun!");
}
display();

//Multiple actions in one functions
function intro(){
    console.log("My name is Maheen");
    console.log("I am a Bcom Computers Students");
    console.log("I am learning Full Stack Development Course");
}
intro();

//Functions with Arguments
//Ex 1: Personalised greeting
function personalisedGreet(name){
    console.log(`Hello, This is Javascript ${name}`);
}
personalisedGreet("Maheen");
personalisedGreet("Alice");
personalisedGreet("Bob");
personalisedGreet("Charlie");

//Ex 2: Sum of two numbers
function sumTwo(a,b){
    let sum=a+b;
    console.log("Sum is:", sum);
}
sumTwo(23,34);
sumTwo(45,34);
sumTwo(68,34);

//Ex 3: Average of three numbers
function averageThree(a,b,c){
let avg = (a + b+ c)/3;
console.log(`average of ${a}, ${b} and ${c} is : ${avg}`);
}
averageThree(12,34,56);
averageThree(10,10,10);
averageThree(50,100,56);

//Ex 4: Personalised Messages
function personalisedMsg(name,age){
    console.log(`${name} is ${age} years old`);
}
personalisedMsg("sarah",34);
personalisedMsg("Maheen",18);

//Ex 5: Calculate rectangle area
function area(length, width){
    let area=length*width;
    console.log("area is:", area);
}
area(3,4);
area(80,20);

//Return Keyword
//Ex 4: using return value in calculations
function getPrice(){
    return 200;
}
let price = getPrice();
let tax = price * 0.1;
let total = price + tax;
console.log("Price:", price);
console.log("Tax:", tax);
console.log("Total is: ", total);

//Ex 5: Return string
function getString(new_name){
    // return "Hello" + name;
    return (`Hello ${new_name}`);
}
getString("Maheen");
getString("Alice")
getString("Bob")
getString("Charlie")
console.log("Not getting Ex 5 output");

//Scope
//Function Scope
//Ex 1: Basic function scope
function showScore(){
    let score=100;
    console.log(score);
}
showScore();
// console.log(score);

//Block Scope{
if (true){
    let temp=42;
    console.log("temperature is:", temp);
}
// console.log(temp);

//Ex 4: Block scope with loops
//Ex 5: Block scope with curly braces

//Lexical Scope
//Ex 1: Inner Functins accessing outer variables
function f1(){
    let x=10;
    function f2(){
        console.log("x is:",x);
    }
    f2();
}
f1();

//Ex 2: Multiple level of nesting
function level1(){
    let a=10;
    function level2(){
        let b=20;
        function level3(){
            console.log("a is:",a);
            console.log("b is:",b);
        }
        level3();
    }
    level2();
}
level1();

//Ex 3: Outer function cannot access inner functions
//Ex 4: USing outer parameters in inner function
function newGreet(given_name){
    function splGreet(){
        console.log("Hello,",given_name);
        // return "Hello"+name;
    }
    splGreet();
}
newGreet("Maheen");
newGreet("Alice");
newGreet("Bob");
newGreet("Charlie");

//6. FUNCTION EXPRESSION
//EX 1: BASIC FUNCTION EXPRESSION
const multiply = function(a,b){
    return a*b;
};

console.log(multiply(4,5));
console.log(multiply(10,5));

// Ex 2: function expression with greeting
let greeting1 = function(name){
    console.log("hi,"+ name + "!");
};
console.log(greeting1("Maheen"));
console.log(greeting1("Alice"));

//Ex 3: Arrow function(modern syntax)
const square = (n1)=>{
    return n1*n1;
};
console.log(square(5));
console.log(square(100));

//Ex 4: Storing Different functions

//7. Higher-Order Functions
//Ex 1: Function accepting another function
function repeatTask(func, n){
    for(let i=0; i<n; i++){
        func();
    }
}
const alertUSer=()=>{
    console.log("Alert");
};
repeatTask(alertUSer, 4
);

//Ex 2: Apply discount to price
function applyDiscount(price, discountFunc){
    return discountFunc(price);
}
const tenPercent=(price)=>price*0.9;
const twentyPercent=(price)=>price*0.8;
console.log(applyDiscount(400,tenPercent));
console.log(applyDiscount(400,twentyPercent));

//Ex 3: Execute different operations: sam elike above but done add and multiply;

//Ex 4: Process Array Elements


