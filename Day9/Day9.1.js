//foreach(elem,index,array)
//EX 1: Print all Elements and Ex: 2 Print with index
let fruits=["Apple","Banana", "Mangoo", "Orange"];
fruits.forEach((fruit,index)=>{
    console.log(index,fruit);
});

//Ex 3: Calculate sum using external variable
let numbers=[10,20,30,40,50];
let sum=0;
numbers.forEach((num)=>{
    sum+=num;
});
console.log(sum);

//Ex 4:Add Formatted Prices
let Prices=[99,149,299,499];
Prices.forEach((price)=>{
    console.log(`₹7${price}.00`);
});

//Ex 5:Push to another array
let names=["alice","bob","charlie"];
let upperName=[];
names.forEach((name)=>{
    upperName.push(name.toLocaleUpperCase());
});
console.log(upperName);

//Ex 6:Print Multiplication Table
let numArr=[1,2,3,4,5];
numArr.forEach((num)=>{
    console.log(`5 x 1 = ${5*num}`);
});

//Ex 7:Objects
let students = [
{ name: "Rahul", age: 20 },
{ name: "Priya", age: 22 },
{ name: "Arjun", age: 19 }
];
students.forEach((student)=>{
    console.log(`${student.name} is ${student.age} years old`);
});

//Ex 8:checking condition
let scores=[85, 92, 78, 45, 90];
scores.forEach((score)=>{
    if(score>=80){
        console.log(`${score} - Excellent!`);
    }else{
        console.log(`${score} - Keep trying!`);
    }
});

{
//MAp
// let newArr=Array.map(Element,index,array)=>{
    // return transformedElement});
//Ex 1: Double all numbers
let numbers=[1,2,3,4,5];
let Double=numbers.map((num)=>num*2);
console.log(Double);    //2,4,6
console.log(numbers); //unchnaged or original array

//Ex 2:Convert to UpperCase
let names = ["alice", "bob", "charlie"];
let upperNames = names.map((name) => name.toUpperCase());
console.log(upperNames);

//Ex 3: Square all numbers
let newNum = [2, 3, 4, 5];
let squares = Newnum.map((num) => num ** 2);
console.log(squares); 

//Ex 4: Extract Object Properties
let students = [
{ name:"John", marks: 85 },
{ name:"Sarah", marks: 92 },
{ name:"Mike", marks: 78 }
];
let Objnames = students.map((student) => student.name);
console.log(Objnames);

//Ex 5: Add GST to Prices
let prices = [100, 200, 150, 300];
let pricesWithGST = prices.map((price) => price * 1.18);
console.log(pricesWithGST); 

//Ex 6: Create fullNames
let firstNames = ["Raj", "Priya", "Amit"];
let lastNames = ["Sharma", "Patel", "Kumar"];
let fullNames= firstNames.map((firstName,index)=>{
    return `${firstName} ${lastNames[index]}`;
});
console.log(fullNames);

//Ex 7: Format AS CURRENCY
let amounts=[100,250,500,1000];
let formattedAmount=amounts.map((amount) => {
    `₹${amount}.00`});
console.log(formattedAmount);

//Ex 8: Create HTML ELEMENTS
let items=["Home", "About", "Services", "Contact"];
let menuItems=items.map((item)=> `<li> ${item}</li>`);

//Ex 9: Temperature Conversion 
let celsius = [0, 10, 20, 30, 40];
let fahrenheit = celsius.map((temp) => (temp * 9/5) + 32);
console.log(fahrenheit);

//Ex 10: Add INDEX to Items
let fruits=["Apple","Banana","Mango"];
let numberedList=fruits.map((fruit,index) =>`${index+1}.${fruit}`);
console.log(numberedList);
}

{
//Filter Method
// let newArray = array.filter((element, index, array) => {
// return condition; // must return true or false
// });

//Ex 1/Ex 2: Get Even Numbers & Odd Numbers
let numbers=[1,2,3,4,5,6,7,8,9,10];
let evens=numbers.filter((num)=>num%2 === 0);
console.log(evens);
let odds=numbers.filter((num)=>num%2!=0);
console.log(odds);

//Ex 3: Get Passing Grades
let grades=[45,78,89,34,92,56,67];
let passing=grades.filter((grade) => grade >= 50);
console.log(passing); 

//Ex 4: Filter by String Length
let words=["hi","hello","bye","goodbye","hey"];
let longWords=words.filter((word)=> word.length>3 );
console.log(longWords);
console.log(words);

//Ex 5: Get Adults Only
let allPeople = [
{name:"John", age:17},
{name:"Sarah", age:22},
{name:"Mike", age:15},
{name:"Emma", age:25},
{name:"Tom", age:16}
];
let adults = allPeople.filter((person) => person.age >= 18);
console.log(adults);

//Ex:6 Get Names Starting with 'A'
let names = ["Alice", "Bob", "Andrew", "Charlie", "Amanda"];
let aNames = names.filter((name) => name[0] === "A");
console.log(aNames); // ["Alice", "Andrew", "Amanda"]

//Ex 7: Affordable items object
let products = [
{name:"Laptop", price:50000},
{name:"Mouse", price:500},
{name:"Keyboard", price:1500},
{name:"Monitor", price:15000}
];
let affordable=products.filter((product) => product.price <= 2000);
console.log(affordable);

//EX 8: Remove Specific Items
let cart=["apple","mango","banana","mango","apple","mango","apple","orange","mango"];
let withoutMango=cart.filter((item)=>item != "mango");
console.log(withoutMango)

//Ex 9: Get POsitive NUmbers
let number=[5, -3, 8, -1, 0, 12, -7, 4];
let positive=number.filter((num) => num > 0);
console.log(positive); // [5, 8, 12, 4]
console.log(number);
}

{
//some and every Method (fives true or false)
//Ex 1:every
let ages=[20, 25, 18, 30, 22];
let allAdults=ages.every((age) => age>= 18);
console.log(allAdults); 

//Ex 2: Check if all failed
let ageArr=[20,25,18,30,22];
let allAdultsArr=ageArr.every((age)=>age>=18);
console.log(allAdults);

//Ex 3: Check if ALL NUMBERS ARE POSITIVE
let NewnumbersArr=[5, 10, 15, 20];
let allPositive=NewnumbersArr.every((num) => num > 0);
console.log(allPositive); 

//Ex 4: Check if all students PASSED
let marks=[78,85,92,67,89];
let allPassed=marks.every((mark) => mark >= 50);
console.log(allPassed); 

//Ex 5: Check if ALL products are in stock
let products = [
{name:"Laptop", inStock:true},
{name:"Mouse", inStock:true},
{name:"Keyboard", inStock:false}
];
let allAvailable=products.every((product)=>product.inStock===true);
console.log(allAvailable);
}
{
//some
//Ex 1: CHeck IF any Tenager exists
let ages=[20,25,17,30,22];
let hasTeenager=ages.some((age) => age < 18);
console.log(hasTeenager); 

//Ex 2: Check if any Negative NUmber
let NumbArr=[5,10,-3,20,25];
let hasNeg=NumbArr.some((num)=>num < 0);
console.log(hasNeg);

//Ex 3: Check IF any Student Failed
let marks=[78,85,92,45,89];
let anyoneFailed=marks.some((mark)=>mark < 50);
console.log(anyoneFailed); 

//Ex 5: Check if any Task is incoomplete
let tasks=[
{task:"Buy milk", done: true},
{task:"Clean room", done: false},
{task:"Study", done: true}
];
let hasIncomplete = tasks.some((item) => item.done === false);
console.log(hasIncomplete); 
}

{
//Practice Problems
//Problem 1(forEach())
// Create an array of 5 cities. Use forEach to print "I want to visit [city name]" for each city.
let cities=["Hyderabad", "Chennai", "Kolkata", "Mumbai", "Delhi"];
cities.forEach((city)=>{console.log(`I want to visit ${city}`);})

//Problem 2(map)
// Create an array of 5 numbers. Use map to create a new array where each number is increased by 100.
let arrNum=[1,2,3,4,5]
let arrNumIn100=arrNum.map((num)=> num*100)
console.log(arrNumIn100);

// Problem 3 (filter)
// Create an array of numbers from 1 to 20. Use filter to get only numbers divisible by 3.
let numbers=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
let numDivBy3=numbers.filter(num => num%3 === 0)
console.log(numDivBy3);

// Problem 4 (map + objects)
// Create an array of student objects with name and marks . Use map to create a new array of objects that includes a grade property (A for >= 90, B for >= 75, C for >= 50, F for < 50).
let students=[
    {name:"A", marks:95},
    {name:"B", marks:74 },
    {name:"C", marks:50},
    {name:"D", marks:45},
    {name:"E", marks:88 }
];
let newArrObj=students.map((student)=>{
    let grade;
    if(student.marks>=90){
        grade = "A";
    }else if(student.marks>=75){
    grade ="B";
    }else if(student.marks>=50){
        grade="C";
    }
    else {
        grade="F";
    }
    return {student, grade: grade};
    console.log(newArrObj);

})

//Problem 5
// Create an array of products with name and price . Use filter to get products priced between ₹500 and ₹2000.
// Array of products as of 2026
let products =[
  { name:"Mouse", price: 450 },
  { name:"Keyyboard", price: 1800 }, 
  { name: "USB", price: 1200 },           
  { name: "Monitor", price: 15000 },
  { name: "Laptop Stand", price: 850 },         
];
let filteredProducts = products.filter(product => product.price >= 500 && product.price <= 2000);

console.log(filteredProducts);

//Problem 6
// Create an array of 5 numbers. Check if all numbers are greater than 10.
let NumArr=[6,16,25,78,4];
let Arr_10=NumArr.every((num)=> num>10);
console.log(Arr_10);

//Problem 7 (some)
// Create an array of words. Check if any word contains the letter 'z'.
let words = ["apple", "banana", "cherry", "zebra", "date"];
let containZ=words.some((word)=>word.includes('z'));
console.log(containZ);

//Problem 8
// Create an array of numbers. First filter out odd numbers, then use map to square the remaining even numbers.

}
