// 1. The reduce Method
JavaScript

// Example 1: Sum of all numbers
let numbers_red1 = [1, 2, 3, 4, 5];
let sum_red1 = numbers_red1.reduce((total, num) => {
  return total + num;
}, 0);
console.log(sum_red1); // 15

// Example 2: Find the maximum value
let nums_red2 = [10, 5, 25, 8, 12];
let max_red2 = nums_red2.reduce((max, curr) => {
  if (curr > max) return curr;
  return max;
}, nums_red2[0]);
console.log(max_red2); // 25

// Example 3: Counting occurrences
let fruits_red3 = ["apple", "banana", "apple", "orange", "banana", "apple"];
let tally_red3 = fruits_red3.reduce((obj, fruit) => {
  if (obj[fruit]) {
    obj[fruit]++;
  } else {
    obj[fruit] = 1;
  }
  return obj;
}, {});
console.log(tally_red3);

// Example 4: Calculate total cart price
let cart_red4 = [
  { item: "Laptop", price: 1000 },
  { item: "Mouse", price: 50 },
  { item: "Bag", price: 100 }
];
let totalBill_red4 = cart_red4.reduce((total, p) => total + p.price, 0);
console.log(totalBill_red4);

// Example 5: Flatten an array
let nested_red5 = [[1, 2], [3, 4], [5, 6]];
let flat_red5 = nested_red5.reduce((acc, curr) => acc.concat(curr), []);
console.log(flat_red5);


// 2. Default Parameters
JavaScript

// Example 1: Basic default parameter
function greet_def1(name = "Guest") {
  console.log(`Hello, ${name}!`);
}
greet_def1("Alice"); // Hello, Alice!
greet_def1();        // Hello, Guest!

// Example 2: Multiple parameters
function calculatePrice_def2(price, tax = 0.05) {
  return price + price * tax;
}
console.log(calculatePrice_def2(100));       // 105
console.log(calculatePrice_def2(100, 0.10)); // 110

// Example 3: Default values using other parameters
function multiply_def3(a, b = a) {
  return a * b;
}
console.log(multiply_def3(5)); // 25


// 3. Spread Operator (Arrays)
JavaScript

// Example 1: Copying an array
let original_spr1 = [1, 2, 3];
let copy_spr1 = [...original_spr1];
copy_spr1.push(4);
console.log(original_spr1); // [1, 2, 3]
console.log(copy_spr1);     // [1, 2, 3, 4]

// Example 2: Merging arrays
let arrA_spr2 = [1, 2];
let arrB_spr2 = [3, 4];
let combined_spr2 = [...arrA_spr2, ...arrB_spr2];
console.log(combined_spr2); // [1, 2, 3, 4]

// Example 3: Spread with strings
let str_spr3 = "Hello";
let chars_spr3 = [...str_spr3];
console.log(chars_spr3); // ["H", "e", "l", "l", "o"]

// Example 4: Passing arguments to functions
let nums_spr4 = [10, 20, 30];
console.log(Math.max(...nums_spr4)); // 30


// 4. Spread Operator (Objects)
JavaScript

// Example 1: Copying an object
let user_obj1 = { name: "Alice", age: 25 };
let copy_obj1 = { ...user_obj1 };
console.log(copy_obj1);

// Example 2: Merging objects
let info_obj2 = { name: "Bob", city: "NYC" };
let contact_obj2 = { email: "bob@test.com" };
let profile_obj2 = { ...info_obj2, ...contact_obj2 };
console.log(profile_obj2);

// Example 3: Updating properties
let base_obj3 = { color: "red", size: "M" };
let updated_obj3 = { ...base_obj3, size: "L" };
console.log(updated_obj3);


// 5. Rest Parameters
JavaScript

// Example 1: Basic rest parameter
function sumAll_rest1(...nums) {
  return nums.reduce((total, n) => total + n, 0);
}
console.log(sumAll_rest1(1, 2, 3, 4)); // 10

// Example 2: Mixed parameters
function register_rest2(primary, secondary, ...others) {
  console.log(`First: ${primary}, Second: ${secondary}`);
  console.log(`Others: ${others}`);
}
register_rest2("A", "B", "C", "D", "E");


// 6. Destructuring (Arrays)
JavaScript

// Example 1: Basic destructuring
let colors_dest1 = ["Red", "Green", "Blue"];
let [c1, c2, c3] = colors_dest1;
console.log(c1); // "Red"

// Example 2: Skipping elements
let [first_dest2, , third_dest2] = ["A", "B", "C"];
console.log(first_dest2, third_dest2);

// Example 3: Rest operator with destructuring
let [top_dest3, ...remaining_dest3] = [1, 2, 3, 4, 5];
console.log(top_dest3);
console.log(remaining_dest3);


// 7. Destructuring (Objects)
JavaScript

// Example 1: Basic destructuring
let user_destO1 = { name: "Alice", age: 25 };
let { name, age } = user_destO1;
console.log(name, age);

// Example 2: Renaming variables
let { name: userName_destO2, age: userAge_destO2 } = user_destO1;
console.log(userName_destO2, userAge_destO2);

// Example 3: Default values
let { city_destO3 = "Unknown" } = user_destO1;
console.log(city_destO3);

// Example 4: Nested destructuring
let data_destO4 = { user: { id: 1, email: "test@test.com" } };
let {
  user: { email: userEmail_destO4 }
} = data_destO4;
console.log(userEmail_destO4);
