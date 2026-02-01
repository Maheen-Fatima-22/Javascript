{
//REDUCE METHOD
//EXAMPLE 1: SUM OF ALL NUMBERS
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((total, num) => {
return total + num;
}, 0);
console.log(sum); 

//EX 2: PRODUCT OF ALL NUMBERS
let numbers2 = [2, 3, 4, 5];
let product = numbers2.reduce((result, num) => result * num, 1);
console.log(product);

//EX 3: CALCULATE TOTAL PRICE
let cart = [
{item:"Shirt", price: 500},
{item:"Shoes", price: 1200},
{item:"Hat", price: 300}
];
let total = cart.reduce((sum, product) => sum + product.price, 0);
console.log(total); 

//EX 4: COUNT OCCURENCES
let fruits = ["apple", "banana", "apple", "mango", "apple", "banana"];
let count = fruits.reduce((counter, fruit) => {
counter[fruit] = (counter[fruit] || 0) + 1;
return counter;
}, {});
console.log(count);

//EX 5: FLATTEN NESTED ARRAYS
let nested = [[1, 2],[3, 4],[5, 6]];
let flat = nested.reduce((acc, arr) => acc.concat(arr), []);
console.log(flat); 

//EX 6: FIND LONGEST WORD
let words = ["hi", "hello", "hey", "goodbye"];
let longest = words.reduce((longest, word) => {
return word.length > longest.length ? word : longest;
}, "");
console.log(longest);

//EX 7: GROUP BY CATEGORY
let items = [
{name:"Apple", type:"fruit"},
{name:"Carrot", type:"vegetable"},
{name:"Banana", type:"fruit"},
{name:"Potato", type:"vegetable"}
];
let grouped = items.reduce((result, item) => {
if (!result[item.type]) {
result[item.type] = [];
}
result[item.type].push(item.name);
return result;
}, {});
console.log(grouped);

//EX 8: CALCULATE AVERAGE
let scores = [85, 90, 78, 92, 88];
let sum1 = scores.reduce((total, score) => total + score, 0);
let average = sum1 / scores.length;
console.log(average); 
}

{
//2. Finding Maximum in Array
// EX1: FIND MAX NUM
let numbers = [45, 78, 23, 89, 34, 12];
let max = numbers.reduce((maximum, num) => {
return num > maximum ? num : maximum;
});
console.log(max); 

//EX 2: FIND MAX WITH INITIAL VALUE
let numbers2 = [45, 78, 23, 89, 34];
let max2 = numbers2.reduce((maximum, num) => {
return num > maximum ? num : maximum;
}, numbers2[0]);
console.log(max2);

//EX 3: FIND MIN NUM
let numbers3 = [45, 78, 23, 89, 34, 12];
let min = numbers3.reduce((minimum, num) => {
return num < minimum ? num : minimum;
});
console.log(min); 

//EX 4: FIND HIGHEST PRICE
let products = [
{name:"Laptop", price:50000},
{name:"Mouse", price:500},
{name:"Monitor", price:15000}
];
let maxPrice = products.reduce((max, product) => {
return product.price > max ? product.price : max;
}, 0);
console.log(maxPrice); 

//EX 5: FIND STUDENT WITH HIGHEST MARKS
let students = [
{name:"Rahul", marks:85},
{name:"Priya", marks:92},
{name:"Arjun", marks:78}
];
let topper = students.reduce((highest, student) => {
return student.marks > highest.marks ? student : highest;});
console.log(topper);
}

{
//DEFAULT PARAMETERS
//EX 1: SIMPLE GREET
function greet(name = "Guest") {
console.log(`Hello, ${name}!`);
}
greet("Alice"); 
greet();

//EX 2: CAL WITH TAX
function calculateTotal(price, taxRate = 0.18) {
return price + (price * taxRate);
}
console.log(calculateTotal(1000)); 
console.log(calculateTotal(1000, 0.10)); 

//EX 3: MULTIPLE DEFAULTS
function createUser(name, age = 18, country = "India") {
return {name, age, country};
}
console.log(createUser("Raj"));
console.log(createUser("Priya", 25));
console.log(createUser("Tom", 30, "USA"));

//EX 4: POWER FUNC
function power(base, exponent = 2) {
return base ** exponent;
}
console.log(power(5)); 
console.log(power(5, 3));
console.log(power(2, 4)); 

//EX 5: CAL DISCOUNT
function applyDiscount(price, discount = 10) {
return price-(price*discount/100);
}
console.log(applyDiscount(1000)); 
console.log(applyDiscount(1000, 20));

//EX 6: ARRAY SLICE WITH DEF
function getElements(arr, start = 0, end = arr.length) {
return arr.slice(start, end);
}
let numbers = [1, 2, 3, 4, 5];
console.log(getElements(numbers)); 
console.log(getElements(numbers, 2)); 
console.log(getElements(numbers, 1, 3));

//EX 7: USING EXP AS DEF
function multiply(a, b = a*2){
return a*b;
}
console.log(multiply(5)); 
console.log(multiply(5, 3)); 
}
{
//SPREAD OPERATOR
//EX 1: COPY AN ARRAY
let original = [1, 2, 3, 4];
let copy = [...original];
console.log(copy); 

// Proof they're different arrays
copy.push(5);
console.log(original); //UNCHANGED
console.log(copy);   //CHANGE[1,2,3,4,5]

//EX 2: MERGE 2 ARRAYS
let arr1 = [1,2,3];
let arr2 = [4,5,6];
let merged = [...arr1, ...arr2];
console.log(merged); 

// EX 3: ADD ELEM WHILE COPYING
let numbers = [2,3,4];
let expanded = [1, ...numbers, 5, 6];
console.log(expanded);

//EX 4:COMBINE MULTIPLE ARRAYS
let fruits = ["apple", "banana"];
let vegetables = ["carrot", "potato"];
let dairy = ["milk", "cheese"];
let groceries = [...fruits, ...vegetables, ...dairy];
console.log(groceries);

//EX 5: SPREAD STR INTO ARR
let word="Hello";
let letters=[...word];
console.log(letters);

//EX 6: INSERT IN MID
let start = [1,2];
let end = [5,6];
let middle = [3,4];
let complete = [...start, ...middle, ...end];
console.log(complete); 

//EX 7: PASS ARR ELEM AS FUNC ARGUMENTS
function sum(a,b,c) {
return a + b + c;
}
let numbers2 = [1,2,3];
console.log(sum(...numbers2)); 

//EX 8: FIND MAX IN ARR
let numbersArr = [45,78,23,89,34];
let max = Math.max(...numbersArr);
console.log(max); 
}
{
//SPREAD WITH OBJECT LITERALS
//EX 1: COPY AN OBJ
let original = {name:"John", age:25};
let copy = { ...original };
console.log(copy); 

// Proof they're different objects
copy.age = 30;
console.log(original); //UNCHANGE
console.log(copy); //CHANGE

//EX 2: ADD NEW PROPERTIES
let user = {name: "Alice", age:22};
let updatedUser = { ...user, city: "Mumbai" };
console.log(updatedUser);

//EX3: OVERRIDE PROP
let user2 = {name:"Tony Stark",email:"tony@stark.com",age:45};
let updatedUser2 = {
...user2,
email: "ironman@stark.com", 
city: "New York" 
};
console.log(updatedUser2);

//EX 4: MERGE MULTIPLE OBJ
let personal = {name:"Rahul", age:25};
let contact = {email: "rahul@email.com", phone:"9876543210"};
let address = {city:"Delhi", country:"India"};
let complete = {...personal, ...contact, ...address };
console.log(complete);

//EX 5: UPDATED NESTED OBJ(SHALLOW COPY ISSUE)
 let user3 = {
name:"John",
address:{city:"Mumbai", pin:400001}
};
let updated = { ...user3, name: "Johnny"};
console.log(updated);
//ADDRSS IS STILL REF, NOT DEEP COPIED

//EX 6: ADD COMPUTED PROP
let product = { name: "Laptop", price: 50000 };
let withTax = {
...product,
tax: product.price * 0.18,
total: product.price * 1.18};
console.log(withTax);
}
{
//REST OP
//EX 1:
function sum(...numbers) {
return numbers.reduce((total, num) => total + num, 0);}
console.log(sum(1, 2, 3)); 
console.log(sum(5, 10, 15, 20)); 
console.log(sum(100, 200, 300, 400)); 

//EX 2:
function announce(winner, ...others) {
console.log(`Winner: ${winner}`);
console.log(`Runners-up: ${others.join(", ")}`);
}
announce("Alice", "Bob", "Charlie", "David");

//EX 3:
function createTeam(captain, viceCaptain, ...players) {
return {
captain,
viceCaptain,
players
};
}
let team = createTeam("Virat", "Rohit", "Dhoni", "Hardik", "Bumrah");
console.log(team);

//EX 4: AVG
function average(...numbers) {
let sum = numbers.reduce((total, num) => total + num, 0);
return sum / numbers.length;
}
console.log(average(10, 20, 30));
console.log(average(85, 90, 78, 92)); 

//EX 5: FITER AND COLLECT
function getEvens(...numbers) {
return numbers.filter(num => num % 2 === 0);
}
console.log(getEvens(1, 2, 3, 4, 5, 6, 7, 8));

//EX 6: MULTIPLY ALL BY A FACTOR
function multiplyAll(factor, ...numbers) {
return numbers.map(num => num * factor);
}
console.log(multiplyAll(2, 1, 2, 3,4)); 
console.log(multiplyAll(10,5,6,7)); 

//EX 7
function describePodium(first, second, ...others) {
console.log(`Gold: ${first}`);
console.log(`Silver: ${second}`);
console.log(`Others: ${others.join(", ")}`);
}
describePodium("India", "Australia", "England", "Pakistan", "South Africa");
}
{
//ARRAY DESTRUCTURING
//EX 1:
let colors = ["Red", "Green", "Blue"];
let [first, second, third] = colors;
console.log(first); 
console.log(second); 
console.log(third); 

//EX 2:
let numbers = [1, 2, 3, 4, 5];
let [first1, second1] = numbers;
console.log(first1); 
console.log(second1); 

//EX 3:
let numbers4 = [10, 20, 30, 40, 50];
let [first2, , third2, , fifth2] = numbers4;
console.log(first2);
console.log(third2); 
console.log(fifth2); 

//ex 4
let a = 5;
let b = 10;
[a, b] = [b, a]; 
console.log(a); 
console.log(b); 

//ex 5
let [a1 = 1, b1 = 2, c1 = 3] = [10, 20];
console.log(a1); 
console.log(b1); 
console.log(c1); 

//ex 6
let numbersArr = [1, 2, 3, 4, 5];
let [firstNum, secondNum, ...rest] = numbersArr;
console.log(firstNum); 
console.log(secondNum); 
console.log(rest); 

//ex 7
let data = [1, [2, 3], 4];
let [a0, [b0, c], d] = data;
console.log(a0); 
console.log(b0); 
console.log(c); 
console.log(d); 

//ex 8:
function getScores(){
return [95, 87, 92];
}
let [highest, middle, lowest] = getScores();
console.log(highest); 
console.log(middle); 
console.log(lowest); 
}
{
//OBJECT DESTRUCTURING
//EX 1: 
let student={
    name9: "Rahul",
    age: 20,
    grade: "A",
};
let { name9, age, grade } = student;
console.log(name9);
console.log(age);
console.log(grade);

//Ex 2: Oeder doesn't matter
let user3 = { name1: "Alice", age: 25, city: "Mumbai" };
let { city, name1, age1 } = user3; 
console.log(name1); 
console.log(age1); 
console.log(city); 

//EX 3:
let user4 = {
username: "karan123",
email: "karan@email.com"
};
let { username: id, email: mail } = user4;
console.log(id); 
console.log(mail); 
// console.log(username); // Error: username is not defined

//EX 4: DEFAULT VALUES
let settings = { theme: "dark" };
let { theme, language = "English", notifications = true } = settings;
console.log(theme); 
console.log(language); 
console.log(notifications); 

//EX 5: RENAMING+DEF VALUES
let product = { name: "Laptop", price: 50000 };
let { name: productName, price, discount = 0 } = product;
console.log(productName); 
console.log(price); 
console.log(discount);

//EX 6: NESTED OBJ DESTRUCTURING
let person = {
name: "John",
address: {
city1: "Mumbai",
pin: 400001,
country: "India"
}
};
let { name, address: { city1, pin } } = person;
console.log(name);
console.log(city1); 
console.log(pin);

//EX 7: FUNC PARAMETER DESTRUCTURING
function displayUser({ name, age, city = "Unknown" }) {
console.log(`${name} is ${age} years old and lives in ${city}`);
}
displayUser({ name: "Priya", age: 22, city: "Delhi" });
displayUser({ name: "Tom", age: 25 });

//EX 8: REST WITH OBJ DESTRUCTURING
let user = {
name: "Alice",
age: 25,
email: "alice@email.com",
phone: "9876543210",
city: "Mumbai"
};
let { name2, age2, ...otherDetails } = user;
console.log(name2); 
console.log(age2); 
console.log(otherDetails);

//EX9: DESTRUCTURING IN LOOPS
let students = [
{ name: "Rahul", marks: 85 },
{ name: "Priya", marks: 92 },
{ name: "Arjun", marks: 78 }
];
students.forEach(({ name, marks }) => {
console.log(`${name} scored ${marks}`);
});

//API RESPONSE DESTRUCTURING
let apiResponse = {
status: "success",
data: {
user5: "john_doe",
posts: 150,
followers: 1200
},
timestamp: "2024-01-15"
};
let {
status,
data: { user5, followers },
timestamp
} = apiResponse;
console.log(status); 
console.log(user5); 
console.log(followers); 
console.log(timestamp); 
}
{
//Practice Problems

// Problem 1 (reduce)
// Create an array of 10 numbers. Use reduce to find the sum of all even numbers.
let numArr=[1,2,3,4,5,6,7,8,9,10]
let sum=numArr.reduce((total, num)=>{
    return (num%2===0) ? total+num : total},0);
// return total;
console.log(sum);

//Problem 2 (reduce - max)
//Create an array of product objects with name and price . Use reduce to find the most expensive product.
// Array of product objects
const products = [
  { name: "Wireless Mouse", price: 250 },
  { name: "Mechanical Keyboard", price: 120},
  { name: "UltraWide Monitor", price: 450},
  { name: "USB-C Cable", price: 150},
  { name: "Webcam", price: 890}
];
const mostExpensive = products.reduce((prev, current) => {
  return (prev.price > current.price) ? prev : current;
});
console.log("Most Expensive Product:", mostExpensive);

//Problem 3 (Default Parameters)
// Write a function calculateArea(length, width = length) that calculates area. If width is not provided, assume it's a square.                            
function calculateArea(length, width = length) {
  let area = length * width;
  return area;
}
console.log(calculateArea(5, 4)); // rectangle → 20
console.log(calculateArea(5));    // square → 25

//Problem 4
let fruits = ["apple", "banana"];
let vegetables = ["carrot", "potato"];
let dairy = ["milk", "cheese"];
let groceries = [...fruits, ...vegetables, ...dairy];
console.log(groceries);

//Problem 5
let user = {
  name: "John",
  email: "john@gmail.com"
};
let fullProfile = {
  ...user,
  age: 22,
  city: "Hyderabad",
  country: "India"
};
console.log(fullProfile);

//Problem 6
function findMax(...numbers) {
  let max = numbers.reduce((currentMax, num) => {
    return num > currentMax ? num : currentMax;
  });
  return max;
}
console.log(findMax(10, 45, 3, 99, 23)); // 99

//Problem 7
let colors = ["red", "blue", "green", "yellow", "black"];
let [first, , third, , last] = colors;
console.log(first); 
console.log(third); 
console.log(last);  

//Problem 8
let book = {
  title: "Wings of Fire",
  author: "A. P. J. Abdul Kalam",
  year: 1999,
  pages: 180
};
let { title, author: writtenBy } = book;
console.log(title);
console.log(writtenBy);

//Problem 9
let students = [
  { name: "Ali", marks: 80 },
  { name: "Sara", marks: 90 },
  { name: "John", marks: 75 },
  { name: "Ayesha", marks: 85 }
];
let names = students.map(student => student.name);
let [first1, second, third1] = names;
console.log(first1, second, third1);

//Problem 10
function showStudent({ name, marks, email = "Not Given" }) {
  console.log("Name:", name);
  console.log("Marks:", marks);
  console.log("Email:", email);
}
showStudent({
  name: "Fatima",
  marks: 92
});
}

