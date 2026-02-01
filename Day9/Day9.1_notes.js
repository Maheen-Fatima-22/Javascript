// 1. The forEach Method
JavaScript

// Example 1: Print all elements
let fruits_91 = ["Apple", "Banana", "Mango", "Orange"];
fruits_91.forEach((fruit) => {
  console.log(fruit);
});

// Example 2: Print with index
let colors_91 = ["Red", "Green", "Blue"];
colors_91.forEach((color, index) => {
  console.log(`${index}: ${color}`);
});

// Example 3: Calculate sum using external variable
let numbers_91 = [10, 20, 30, 40, 50];
let sum_91 = 0;
numbers_91.forEach((num) => {
  sum_91 += num;
});
console.log(`Total: ${sum_91}`); // Total: 150

// Example 4: Array of objects
let users_91 = [
  { name: "Alice", active: true },
  { name: "Bob", active: false },
  { name: "Charlie", active: true }
];
users_91.forEach((user) => {
  console.log(`${user.name} is ${user.active ? "Online" : "Offline"}`);
});


// 2. The map Method
JavaScript

// Example 1: Double the numbers
let nums_map1 = [1, 2, 3, 4, 5];
let doubled_map1 = nums_map1.map((num) => num * 2);
console.log(doubled_map1); // [2, 4, 6, 8, 10]

// Example 2: Convert to uppercase
let names_map2 = ["john", "jane", "alex"];
let formatted_map2 = names_map2.map((name) => name.toUpperCase());
console.log(formatted_map2); // ["JOHN", "JANE", "ALEX"]

// Example 3: Extracting data from objects
let students_map3 = [
  { name: "Alice", score: 95 },
  { name: "Bob", score: 80 }
];
let studentNames_map3 = students_map3.map((s) => s.name);
console.log(studentNames_map3); // ["Alice", "Bob"]

// Example 4: Creating HTML strings
let items_map4 = ["Item 1", "Item 2", "Item 3"];
let listItems_map4 = items_map4.map((item) => `<li>${item}</li>`);
console.log(listItems_map4);

// Example 5: Modifying objects while mapping
let cart_map5 = [
  { product: "Phone", price: 500 },
  { product: "Laptop", price: 1000 }
];
let discountedCart_map5 = cart_map5.map((item) => {
  return { ...item, discountPrice: item.price * 0.9 };
});


// 3. The filter Method
JavaScript

// Example 1: Filter even numbers
let nums_filt1 = [1, 2, 3, 4, 5, 6];
let evens_filt1 = nums_filt1.filter((n) => n % 2 === 0);
console.log(evens_filt1); // [2, 4, 6]

// Example 2: Filter long words
let words_filt2 = ["apple", "banana", "kiwi", "orange", "pear"];
let longWords_filt2 = words_filt2.filter((w) => w.length > 5);
console.log(longWords_filt2); // ["banana", "orange"]

// Example 3: Finding active users
let users_filt3 = [
  { name: "A", active: true },
  { name: "B", active: false },
  { name: "C", active: true }
];
let activeUsers_filt3 = users_filt3.filter((u) => u.active);

// Example 4: Search functionality
let items_filt4 = ["iPhone 13", "iPhone 14", "Samsung S23"];
let search_filt4 = "iPhone";
let result_filt4 = items_filt4.filter((item) => item.includes(search_filt4));

// Example 5: Filtering by price range
let products_filt5 = [
  { name: "Pen", price: 10 },
  { name: "Bag", price: 500 },
  { name: "Watch", price: 2000 }
];
let premium_filt5 = products_filt5.filter((p) => p.price >= 500);


// 4. Every and Some Methods
JavaScript

// Example 1: every - Check if all are positive
let nums_every1 = [1, 2, 3, 4];
console.log(nums_every1.every((n) => n > 0)); // true

// Example 2: every - Check if all passed
let marks_every2 = [45, 60, 33, 80];
console.log(marks_every2.every((m) => m >= 33)); // true

// Example 3: some - Check if any even number exists
let nums_some3 = [1, 3, 5, 8, 9];
console.log(nums_some3.some((n) => n % 2 === 0)); // true

// Example 4: some - Check for empty strings
let inputs_some4 = ["Alice", "", "Bob"];
console.log(inputs_some4.some((i) => i === "")); // true


// 5. Method Chaining
JavaScript

// Example 1: Filter then map
let numbers_chain1 = [1, 2, 3, 4, 5, 6];
let result_chain1 = numbers_chain1
  .filter((n) => n % 2 === 0)
  .map((n) => n * n);
console.log(result_chain1);

// Example 2: Process object data
let products_chain2 = [
  { name: "Phone", price: 500, category: "Tech" },
  { name: "Shirt", price: 20, category: "Fashion" },
  { name: "Laptop", price: 1000, category: "Tech" }
];
let techNames_chain2 = products_chain2
  .filter((p) => p.category === "Tech")
  .map((p) => p.name);
console.log(techNames_chain2); // ["Phone", "Laptop"]


// 6. The reduce Method (Introduction)
JavaScript

// Example 1: Sum of array
let nums_red1 = [1, 2, 3, 4];
let sum_red1 = nums_red1.reduce((acc, curr) => acc + curr, 0);
console.log(sum_red1); // 10

// Example 2: Find maximum value
let nums_red2 = [10, 50, 20, 80, 30];
let max_red2 = nums_red2.reduce(
  (max, curr) => (curr > max ? curr : max),
  nums_red2[0]
);
console.log(max_red2); // 80
