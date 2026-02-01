//synch ex
console.log("Step 1: Starting the program");
console.log("Step 2: Doing some work");
console.log("Step 3: Finishing up");

//blocking problem
{
console.log("Before the long calculation");
// Imagine this loop takes 5 seconds
for (let i = 0; i < 5000000000; i++) {
// Heavy calculation
}
console.log("After the long calculation");
}
// 2. Synchronous vs. Asynchronous Operations
// All of these are synchronous (instant)
{let x = 10;
let y = 20;
let sum = x + y;
console.log(sum); // 30
let name = "Alice";
let greeting = "Hello, " + name;
console.log(greeting); // Hello, Alice
}
// Asynchronous Code: Operations That Take Time
{
console.log("Starting");
//async block
setTimeout(() => {
console.log("This appears after 2 seconds");
}, 2000);
console.log("Ending");
}
// 3. I/O Bound vs. CPU Bound Tasks
{
// CPU Bound - The processor is working hard
function fibonacci(n) {
if (n <= 1) return n;
return fibonacci(n - 1) + fibonacci(n - 2);
}
console.log("Calculating...");
let result = fibonacci(40); // This will take several seconds
console.log("Result:", result);
console.log("Done!");
}
// I/O Bound Tasks
{
// I/O Bound - Waiting for external resource
fetch('https://api.example.com/data')
.then(response => response.json())
.then(data => console.log(data));
console.log("Request sent, but not waiting!");
}
// 4. setTimeout:
{
console.log("1. Program starts");
setTimeout(() => {
console.log("2. This runs after 2 seconds");
}, 2000);
console.log("3. Program continues immediately");
}
//Multiple timers
{
console.log("Open CGC Portal");
setTimeout(() => {
console.log("Header loaded");
}, 1000);
setTimeout(() => {
console.log("Student data loaded");
}, 2000);
setTimeout(() => {
console.log("Footer loaded");
}, 500);
console.log("Portal structure ready");
}
// Real Example: Form Submission Simulation
{
function submitForm() {
console.log("Submitting form...");
setTimeout(() => {
console.log("Form submitted successfully!");
console.log("Redirecting to dashboard...");
}, 1500);
console.log("Please wait...");
}
submitForm();
}
// callback fun
{
function greet(name, callback) {
console.log("Hello, " + name);
callback(); // Execute the callback
}
function sayGoodbye() {
console.log("Goodbye!");
}
greet("Alice", sayGoodbye);
}
// Callbacks with Asynchronous Operations
{
function fetchStudentData(studentId, callback) {
console.log("Fetching data for student ID:", studentId);
// Simulate database delay
setTimeout(() => {
let studentData = {
id: studentId,
name: "Rahul Sharma",
course: "Computer Science"
};
console.log("Data fetched successfully!");
callback(studentData);    // Passing data to callback
}, 2000);
}
function displayStudent(data) {
console.log("Displaying student:");
console.log("Name:", data.name);
console.log("Course:", data.course);
}
fetchStudentData(101, displayStudent);
}
//car service stimulation
{
function serviceVehicle(carModel, phoneNumber) {
console.log("Received", carModel, "for service");
console.log("Customer can leave now");
setTimeout(() => {
console.log("Service complete!");
phoneNumber(); // Call the customer back
}, 3000);
}
function customerCallback() {
console.log("📞 Ring ring! Your car is ready!");
console.log("Customer returns to pick up car");
}
serviceVehicle("Honda City", customerCallback);
}
//callback hell
{
// Example: Sequential Tasks
// Task: Change background color in sequence
// Red (1s) // Red (1s) →→ Orange (1s) Orange (1s) →→ Gr Green (1s) een (1s) →→ Blue (1s) Blue (1s)
function changeColor(color, delay, callback) {
setTimeout(() => {
document.body.style.backgroundColor = color;
console.log("Changed to", color);
if (callback) callback();
}, delay);
}
// THE PYRAMID OF DOOM 😱
changeColor("red", 1000, () => {
changeColor("orange", 1000, () => {
changeColor("green", 1000, () => {
changeColor("blue", 1000, () => {
console.log("All colors done!");
});
});
});
});
}
//complex ex
{
// Imagine: Register // Imagine: Register →→ Send Email Send Email →→ Update Database Update Database →→ Send W Send Welcome SMS elcome SMS
function registerUser(username, callback) {
setTimeout(() => {
console.log("User registered:", username);
callback();
}, 1000);
}
function sendVerificationEmail(callback) {
setTimeout(() => {
console.log("Verification email sent");
callback();
}, 1000);
}
function updateDatabase(callback) {
setTimeout(() => {
console.log("Database updated");
callback();
}, 1000);
}
function sendWelcomeSMS(callback) {
setTimeout(() => {
console.log("Welcome SMS sent");
callback();
}, 1000);
}
// CALLBACK HELL - Nearly impossible to read!
registerUser("john_doe", () => {
sendVerificationEmail(() => {
updateDatabase(() => {
sendWelcomeSMS(() => {
console.log("Registration complete!");
});
});
});
});
}
//error handling in callback hell is terrible
{
getData((err, data) => {
if (err) {
console.error("Error in getData");
} else {
processData(data, (err, result) => {
if (err) {
console.error("Error in processData");
} else {
saveData(result, (err, saved) => {
if (err) {
console.error("Error in saveData");
} else {
console.log("Success!");
}
});
}
});
}
});
}
// 7. Promises: The Solution
{
// Creating a Promise
let myPromise = new Promise((resolve, reject) => {
// Asynchronous operation here
let success = true;
if (success) {
resolve("Operation successful!"); // Fulfill the promise
} else {
reject("Operation failed!"); // Reject the promise
}
});
}
// Basic Promise Example
{
let internetSpeed = "fast";
let downloadFile = new Promise((resolve, reject) => {
console.log("Download started...");
setTimeout(() => {
if (internetSpeed === "fast") {
resolve("File downloaded successfully!");
} else {
reject("Download failed: Slow internet");
}
}, 2000);
});
console.log("Download initiated");
console.log(downloadFile); // Promise { <pending> }
}
// Real Example: Database Operation
{
function saveToDatabase(data) {
return new Promise((resolve, reject) => {
console.log("Saving to database...");
setTimeout(() => {
let dbAvailable = true;
if (dbAvailable) {
resolve({
message: "Data saved successfully",
id: 12345,
timestamp: new Date()
});
} else {
reject("Database connection failed");
}
}, 1500);
});
}
let savePromise = saveToDatabase({ name: "John", age: 25 });
console.log(savePromise); // Promise { <pending> }
}
// consuming promises
// The .then() Method
{
let promise = new Promise((resolve, reject) => {
setTimeout(() => {
resolve("Success! Data is here.");
}, 1000);
});
promise.then((message) => {
console.log(message);
})
}
// The .catch() Method
{
let promise = new Promise((resolve, reject) => {
setTimeout(() => {
reject("Error! Something went wrong.");
}, 1000);
});
promise.catch((error) => {
console.log(error); // "Error! Something went wrong."
});
}
{
//api real prb
// promise chain
}
// practice ex
// Exercise 1: Simple Promise
// Create a Promise that simulates checking if a student has passed or failed based on their marks.
{
function checkResult(marks) {
return new Promise((resolve, reject) => {
setTimeout(() => {
if (marks >= 40) {
resolve("Passed! Congratulations!");
} else {
reject("Failed. Better luck next time.");
}
}, 1000);
});
}
// Test it
checkResult(75)
.then((message) => console.log(message))
.catch((error) => console.log(error));
}
// Exercise 2: Promise Chaining
// Create a chain that simulates: Login → Fetch Profile → Fetch Posts
{function login(username) {
return new Promise((resolve) => {
setTimeout(() => {
console.log("Logged in as", username);
resolve(username);
}, 1000);
});
}
function fetchProfile(username) {
return new Promise((resolve) => {
setTimeout(() => {
resolve({ username: username, bio: "Web Developer" });
}, 1000);
});
}
function fetchPosts(profile) {
return new Promise((resolve) => {
setTimeout(() => {
resolve({
profile: profile,
posts: ["Post 1", "Post 2", "Post 3"]
});
}, 1000);
});
}
// Chain them together
login("alice_dev")
.then(fetchProfile)
.then(fetchPosts)
.then((data) => {
console.log("Profile:", data.profile);
console.log("Posts:", data.posts);
})
.catch((error) => console.log("Error:", error));
}
// Exercise 3: Error Handling
// Create a Promise that randomly succeeds or fails.
{function randomOperation() {
return new Promise((resolve, reject) => {
setTimeout(() => {
let random = Math.random();
if (random > 0.5) {
resolve("Success! Random value: " + random);
} else {
reject("Failed! Random value: " + random);
}
}, 1000);
});
}
randomOperation()
.then((message) => console.log("✅ ", message))
.catch((error) => console.log("❌ ", error));
}