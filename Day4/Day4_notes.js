// 1. Introduction to Methods
JavaScript

// Example 1: Using console.log() method
console.log("Hello World");

// Example 2: Using alert() method
alert("Welcome to JavaScript!");

// Example 3: Calling methods on strings
let text_intro = "JavaScript";
text_intro.toUpperCase();

// Example 4: Methods can return values
let message_intro = "hello";
let cleaned_intro = message_intro.trim();
console.log(cleaned_intro); // "hello"

// Example 5: Some methods take arguments
let word_intro = "Mountains";
word_intro.slice(0, 5); // "Mount"


// 2. The .trim() Method
JavaScript

// Example 1: Basic trimming
let username_trim = " coding_wizard";
let clean_trim = username_trim.trim();
console.log(clean_trim); // "coding_wizard"

// Example 2: Trimming user input
let email_trim = " user@example.com";
let cleanEmail_trim = email_trim.trim();
console.log(cleanEmail_trim); // "user@example.com"

// Example 3: Only removes leading and trailing spaces
let text_trim2 = " hello world ";
console.log(text_trim2.trim()); // "hello world"

// Example 4: Original string unchanged
let original_trim = " test ";
let trimmed_trim = original_trim.trim();
console.log(original_trim); // " test "
console.log(trimmed_trim);  // "test"

// Example 5: Trimming empty spaces
let input_trim = " ";
console.log(input_trim.trim()); // ""


// 3. Strings are Immutable
JavaScript

// Example 1: String methods return new strings
let greeting_immut = "hello";
greeting_immut.toUpperCase();
console.log(greeting_immut); // "hello"

// Example 2: Must store the result
let message_immut = "javascript";
let upper_immut = message_immut.toUpperCase();
console.log(message_immut); // "javascript"
console.log(upper_immut);   // "JAVASCRIPT"

// Example 3: Cannot change individual characters
let word_immut = "cat";
word_immut[0] = "b";
console.log(word_immut); // "cat"

// Example 4: Multiple operations create multiple strings
let text_immut = " HELLO ";
let result_immut = text_immut.trim().toLowerCase();
console.log(text_immut);   // " HELLO "
console.log(result_immut); // "hello"

// Example 5: Concatenation creates new strings
let first_immut = "Hello";
let second_immut = "World";
let combined_immut = first_immut + " " + second_immut;
console.log(first_immut);    // "Hello"
console.log(combined_immut); // "Hello World"


// 4. Case Conversion Methods
JavaScript

// Example 1: Converting to uppercase
let msg_case = "JavaScript is Fun";
console.log(msg_case.toUpperCase()); // "JAVASCRIPT IS FUN"

// Example 2: Converting to lowercase
let shout_case = "STOP YELLING";
console.log(shout_case.toLowerCase()); // "stop yelling"

// Example 3: Comparing user input (case-insensitive)
let userInput_case = "Yes";
if (userInput_case.toLowerCase() == "yes") {
  console.log("User agreed!");
}

// Example 4: Mixed case conversion
let mixed_case = "HELLO WORLD";
console.log(mixed_case.toLowerCase()); // "hello world"
console.log(mixed_case.toUpperCase()); // "HELLO WORLD"

// Example 5: Working with email addresses
let email_case = "User@EXAMPLE.COM";
console.log(email_case.toLowerCase()); // "user@example.com"


// 5. String Methods with Arguments - indexOf()
JavaScript

// Example 1: Finding a character
let str_index = "Hello World";
console.log(str_index.indexOf("W")); // 6
console.log(str_index.indexOf("o")); // 4

// Example 2: Finding a substring
let sentence_index = "I love JavaScript";
console.log(sentence_index.indexOf("love")); // 2
console.log(sentence_index.indexOf("Java")); // 7

// Example 3: Character not found
let text_index = "Hello World";
console.log(text_index.indexOf("z")); // -1

// Example 4: Case sensitivity
let word_index = "JavaScript";
console.log(word_index.indexOf("java")); // -1
console.log(word_index.indexOf("Java")); // 0

// Example 5: Checking if substring exists
let message_index = "Welcome to coding";
if (message_index.indexOf("coding") != -1) {
  console.log("Found the word coding!");
}


// 6. Method Chaining
JavaScript

// Example 1: Basic chaining
let msg_chain = " hello ";
let result_chain = msg_chain.trim().toUpperCase();
console.log(result_chain); // "HELLO"

// Example 2: Three methods chained
let input_chain = " JAVASCRIPT ";
let clean_chain = input_chain.trim().toLowerCase().slice(0, 4);
console.log(clean_chain); // "java"

// Example 3: Cleaning user input
let username_chain = " UserName123 ";
let processed_chain = username_chain.trim().toLowerCase();
console.log(processed_chain); // "username123"

// Example 4: Complex chaining
let text_chain = "Hello World";
let output_chain = text_chain.trim().toUpperCase().replace("HELLO", "HI");
console.log(output_chain); // "HI WORLD"

// Example 5: Order matters in chaining
let word_chain = "javascript";
console.log(word_chain.slice(0, 4).toUpperCase()); // "JAVA"
console.log(word_chain.toUpperCase().slice(0, 4)); // "JAVA"


// 7. Slicing Strings
JavaScript

// Example 1: Basic slicing
let word_slice = "Mountains";
console.log(word_slice.slice(0, 5)); // "Mount"
console.log(word_slice.slice(5));    // "ains"

// Example 2: Extracting middle portion
let text_slice = "JavaScript";
console.log(text_slice.slice(4, 10)); // "Script"

// Example 3: Slicing from an index to end
let message_slice = "Hello World";
console.log(message_slice.slice(6)); // "World"

// Example 4: Using negative indices
let lang_slice = "JavaScript";
console.log(lang_slice.slice(-6));   // "Script"
console.log(lang_slice.slice(0, -6)); // "Java"

// Example 5: Getting first and last characters
let name_slice = "Alexander";
console.log(name_slice.slice(0, 1)); // "A"
console.log(name_slice.slice(-1));   // "r"

// 8. Replacing Substrings
JavaScript

// Example 1: Basic replacement
let fruit_rep = "I love apple pie";
console.log(fruit_rep.replace("apple", "cherry")); // "I love cherry pie"

// Example 2: Only first occurrence is replaced
let text_rep = "I love apple pie and apple juice";
console.log(text_rep.replace("apple", "orange")); // "I love orange pie and apple juice"

// Example 3: Case sensitivity
let message_rep = "Hello hello HELLO";
console.log(message_rep.replace("hello", "hi")); // "Hello hi HELLO"

// Example 4: Replacing spaces
let sentence_rep = "Hello World";
console.log(sentence_rep.replace(" ", "-")); // "Hello-World"

// Example 5: Chaining with replace
let str_rep = " javascript ";
let result_rep = str_rep.trim().replace("java", "type");
console.log(result_rep); // "typescript"


// 9. Introduction to Arrays
JavaScript

// Example 1: Creating a simple array
let colors_arr = ["red", "green", "blue"];
console.log(colors_arr); // ["red", "green", "blue"]

// Example 2: Accessing array elements (0-indexed)
let fruits_arr = ["apple", "banana", "mango"];
console.log(fruits_arr[0]); // "apple"
console.log(fruits_arr[2]); // "mango"

// Example 3: Arrays with different data types
let mixed_arr = ["hello", 42, true, 3.14];
console.log(mixed_arr[1]); // 42
console.log(mixed_arr[3]); // 3.14

// Example 4: Array length property
let numbers_arr = [10, 20, 30, 40];
console.log(numbers_arr.length); // 4

// Example 5: Accessing last element
let items_arr = ["first", "second", "third", "fourth"];
let lastIndex_arr = items_arr.length - 1;
console.log(items_arr[lastIndex_arr]); // "fourth"


// 10. Arrays are Mutable
JavaScript

// Example 1: Changing an element
let fruits_mut = ["mango", "apple", "litchi"];
fruits_mut[0] = "banana";
console.log(fruits_mut); // ["banana", "apple", "litchi"]

// Example 2: Modifying multiple elements
let numbers_mut = [1, 2, 3, 4];
numbers_mut[0] = 10;
numbers_mut[3] = 40;
console.log(numbers_mut); // [10, 2, 3, 40]

// Example 3: Changing last element
let colors_mut = ["red", "green", "blue"];
colors_mut[colors_mut.length - 1] = "yellow";
console.log(colors_mut); // ["red", "green", "yellow"]

// Example 4: Arrays vs Strings mutability
let arr_mut = ["a", "b", "c"];
arr_mut[0] = "z"; // Works
console.log(arr_mut); // ["z", "b", "c"]

let str_mut = "abc";
str_mut[0] = "z"; // Doesn't work
console.log(str_mut); // "abc"

// Example 5: Updating based on condition
let scores_mut = [85, 90, 75, 88];
if (scores_mut[2] < 80) {
  scores_mut[2] = 80;
}
console.log(scores_mut); // [85, 90, 80, 88]


// 11. Basic Array Methods (End/Start)
JavaScript

// Example 1: Using push() to add to end
let fruits_meth = ["apple", "banana"];
fruits_meth.push("mango");
console.log(fruits_meth); // ["apple", "banana", "mango"]

// Example 2: Using pop() to remove from end
let colors_meth = ["red", "green", "blue"];
let removed_meth = colors_meth.pop();
console.log(removed_meth); // "blue"
console.log(colors_meth); // ["red", "green"]

// Example 3: Using unshift() to add to start
let numbers_meth = [2, 3, 4];
numbers_meth.unshift(1);
console.log(numbers_meth); // [1, 2, 3, 4]

// Example 4: Using shift() to remove from start
let items_meth = ["first", "second", "third"];
let firstItem_meth = items_meth.shift();
console.log(firstItem_meth); // "first"
console.log(items_meth); // ["second", "third"]

// Example 5: Combining multiple operations
let stack_meth = [1, 2, 3];
stack_meth.push(4);
stack_meth.push(5);
stack_meth.pop();
stack_meth.unshift(0);
console.log(stack_meth); // [0, 1, 2, 3, 4]


// 12. Search and Merge Methods
JavaScript

// Example 1: Using indexOf()
let fruits_search = ["apple", "banana", "mango"];
console.log(fruits_search.indexOf("banana")); // 1
console.log(fruits_search.indexOf("grape")); // -1

// Example 2: Using includes()
let colors_search = ["red", "green", "blue"];
console.log(colors_search.includes("green")); // true
console.log(colors_search.includes("yellow")); // false

// Example 3: Using concat()
let arr1_search = [1, 2, 3];
let arr2_search = [4, 5, 6];
let combined_search = arr1_search.concat(arr2_search);
console.log(combined_search); // [1, 2, 3, 4, 5, 6]

// Example 4: Using reverse()
let numbers_search = [1, 2, 3, 4, 5];
numbers_search.reverse();
console.log(numbers_search); // [5, 4, 3, 2, 1]

// Example 5: Combining methods
let items_search = ["a", "b", "c"];
let moreItems_search = ["d", "e"];
let all_search = items_search.concat(moreItems_search);
console.log(all_search.includes("c")); // true
console.log(all_search.indexOf("d")); // 3


// 13. The .splice() Method
JavaScript

// Example 1: Inserting elements
let months_spl = ["Jan", "March", "April"];
months_spl.splice(1, 0, "Feb");
console.log(months_spl); // ["Jan", "Feb", "March", "April"]

// Example 2: Removing elements
let colors_spl = ["red", "green", "blue", "yellow"];
colors_spl.splice(2, 1);
console.log(colors_spl); // ["red", "green", "yellow"]

// Example 3: Replacing elements
let fruits_spl = ["apple", "banana", "mango"];
fruits_spl.splice(1, 1, "orange");
console.log(fruits_spl); // ["apple", "orange", "mango"]

// Example 4: Removing and adding multiple elements
let numbers_spl = [1, 2, 5, 6];
numbers_spl.splice(2, 0, 3, 4);
console.log(numbers_spl); // [1, 2, 3, 4, 5, 6]

// Example 5: Removing multiple elements
let items_spl = ["a", "b", "c", "d", "e"];
items_spl.splice(1, 3);
console.log(items_spl); // ["a", "e"]


// 14. Array References
JavaScript

// Example 1: Arrays with same values are not equal
// console.log([1, 2] === [1, 2]); // false
console.log([1, 2] == [1, 2]);  // false

// Example 2: Copying a reference
let arr1_ref = [1, 2, 3];
let arr2_ref = arr1_ref;
arr2_ref[0] = 99;
console.log(arr1_ref); // [99, 2, 3]
console.log(arr2_ref); // [99, 2, 3]

// Example 3: Both variables point to same array
let colors_ref = ["red", "green"];
let palette_ref = colors_ref;
palette_ref.push("blue");
console.log(colors_ref);  // ["red", "green", "blue"]
console.log(palette_ref); // ["red", "green", "blue"]

// Example 4: Comparing references
let a_ref = [1, 2, 3];
let b_ref = a_ref;
console.log(a_ref == b_ref); // true
let c_ref = [1, 2, 3];
console.log(a_ref == c_ref); // false

// Example 5: Independent arrays
let original_ref = [1, 2, 3];
let copy_ref = [1, 2, 3];
copy_ref[0] = 99;
console.log(original_ref); // [1, 2, 3]
console.log(copy_ref);     // [99, 2, 3]


// 15. Nested Arrays
JavaScript

// Example 1: Basic nested array
let grid_nest = [[1, 2], [3, 4]];
console.log(grid_nest[0]);    // [1, 2]
console.log(grid_nest[0][1]); // 2

// Example 2: Tic-tac-toe board
let board_nest = [
  ["X", "O", "X"],
  ["O", "X", "O"],
  ["O", "O", "X"]
];
console.log(board_nest[0][0]); // "X"
console.log(board_nest[2][2]); // "X"

// Example 3: Student grades
let grades_nest = [
  ["Alice", 85, 90, 92],
  ["Bob", 78, 88, 84],
  ["Charlie", 92, 95, 88]
];
console.log(grades_nest[0][0]); // "Alice"
console.log(grades_nest[1][2]); // 88

// Example 4: Modifying nested arrays
let matrix_nest = [[1, 2], [3, 4]];
matrix_nest[0][1] = 20;
console.log(matrix_nest); // [[1, 20], [3, 4]]

// Example 5: Complex nested structure
let data_nest = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log(data_nest[1][1]); // 5
console.log(data_nest[2][0]); // 7