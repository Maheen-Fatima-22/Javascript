// 1. Introduction to Object Literals
JavaScript

// Example 1: Simple student object
let student = {
  name: "Alice",
  age: 20,
  grade: "A"
};

// Example 2: Product object
let product = {
  title: "Laptop",
  price: 45000,
  inStock: true
};

// Example 3: Geographic location
let location = {
  latitude: "28.7041°N",
  longitude: "77.1025°E",
  city: "Delhi"
};

// Example 4: Book object
let book = {
  title: "JavaScript Guide",
  author: "John Doe",
  pages: 350,
  published: 2024
};

// Example 5: Social media post
let post = {
  username: "coder_dev",
  content: "Learning JavaScript!",
  likes: 150,
  comments: 23
};


// 2. Accessing Object Properties
JavaScript

// Example 1: Dot notation
let studentInfo = { name: "Alex", age: 21, city: "Seattle" };
console.log(studentInfo.name);
console.log(studentInfo.age);

// Example 2: Bracket notation
console.log(studentInfo["city"]);
console.log(studentInfo["name"]);

// Example 3: Keys with spaces
let person = { "first name": "John", "last name": "Doe" };
console.log(person["first name"]);

// Example 4: Variable as key
let key = "age";
console.log(studentInfo[key]);

// Example 5: Mixed access
let car = { brand: "Toyota", model: "Camry", year: 2024 };
console.log(car.brand);
console.log(car["model"]);


// 3. Modifying Objects (Add, Update, Delete)
JavaScript

// Example 1: Update properties
let studentMod = { name: "Alex", age: 21, city: "Seattle" };
studentMod.age = 22;
studentMod.city = "Boston";
console.log(studentMod);

// Example 2: Add new properties
studentMod.grade = "A+";
studentMod.major = "Computer Science";
console.log(studentMod);

// Example 3: Delete property
delete studentMod.city;
console.log(studentMod);

// Example 4: Multiple modifications
let productMod = { name: "Phone", price: 30000 };
productMod.price = 28000;
productMod.brand = "Samsung";
delete productMod.name;
console.log(productMod);

// Example 5: Bracket notation modification
let carMod = { brand: "Honda" };
carMod["model"] = "Civic";
carMod["year"] = 2024;
console.log(carMod);


// 4. Nested Objects
JavaScript

// Example 1: User database
let userDatabase = {
  user1: { name: "Alice", grade: "A+", city: "Austin" },
  user2: { name: "Bob", grade: "B", city: "Denver" }
};
console.log(userDatabase.user1.name);
console.log(userDatabase.user2.grade);

// Example 2: Company departments
let company = {
  engineering: { employees: 50, manager: "John" },
  sales: { employees: 30, manager: "Sarah" },
  hr: { employees: 10, manager: "Mike" }
};
console.log(company.engineering.employees);
console.log(company.sales.manager);

// Example 3: Student records
let students = {
  student1: { name: "Emma", math: 85, science: 90 },
  student2: { name: "Oliver", math: 78, science: 88 }
};
console.log(students.student1.math);
console.log(students.student2.science);

// Example 4: Inventory
let inventory = {
  electronics: { laptops: 25, phones: 50 },
  clothing: { shirts: 100, pants: 75 }
};
console.log(inventory.electronics.laptops);
console.log(inventory.clothing.shirts);

// Example 5: Modify nested values
let school = {
  classA: { students: 30, teacher: "Ms. Smith" },
  classB: { students: 28, teacher: "Mr. Brown" }
};
school.classA.students = 32;
school.classB.teacher = "Ms. Johnson";
console.log(school.classA.students);
console.log(school.classB.teacher);


// 5. Array of Objects
JavaScript

// Example 1: Students list
let studentsArr = [
  { name: "Alice", age: 20, grade: "A" },
  { name: "Bob", age: 21, grade: "B" },
  { name: "Charlie", age: 19, grade: "A+" }
];
console.log(studentsArr[0].name);
console.log(studentsArr[1].grade);
console.log(studentsArr.length);

// Example 2: Product catalog
let products = [
  { id: 101, name: "Laptop", price: 45000 },
  { id: 102, name: "Mouse", price: 500 },
  { id: 103, name: "Keyboard", price: 1500 }
];
console.log(products[0].name);
console.log(products[2].price);

// Example 3: Social media posts
let posts = [
  { username: "user1", content: "Hello World!", likes: 50 },
  { username: "user2", content: "JavaScript is fun", likes: 120 },
  { username: "user3", content: "Coding daily", likes: 85 }
];
console.log(posts[1].username);
console.log(posts[0].likes);

// Example 4: Courses
let courses = [
  { name: "Math", id: 101, credits: 3 },
  { name: "Physics", id: 102, credits: 4 },
  { name: "Chemistry", id: 103, credits: 3 }
];
console.log(courses[0].credits);
console.log(courses[1].name);

// Example 5: Modify array of objects
let cars = [
  { brand: "Toyota", model: "Camry", year: 2020 },
  { brand: "Honda", model: "Civic", year: 2021 }
];
cars[0].year = 2024;
cars.push({ brand: "Ford", model: "Mustang", year: 2023 });
console.log(cars[0].year);
console.log(cars[2].brand);


// 6. The Math Object
JavaScript

// Example 1: Constants
console.log(Math.PI);
console.log(Math.E);

// Example 2: Absolute values
console.log(Math.abs(-42));
console.log(Math.abs(15));
console.log(Math.abs(-7.5));

// Example 3: Powers
console.log(Math.pow(2, 3));
console.log(Math.pow(5, 2));
console.log(Math.pow(10, 3));

// Example 4: Rounding
console.log(Math.floor(4.9));
console.log(Math.floor(4.1));
console.log(Math.ceil(4.1));
console.log(Math.ceil(4.9));

// Example 5: Circle calculations
let radius = 5;
console.log(2 * Math.PI * radius);
console.log(Math.PI * radius * radius);


// 7. Math.random()
JavaScript

// Example 1: Random decimal
console.log(Math.random());

// Example 2: Random number (0–10)
console.log(Math.random() * 10);

// Example 3: Random percentage
console.log(Math.random() * 100);

// Example 4: Different ranges
console.log(Math.random() * 5);
console.log(Math.random() * 20);
console.log(Math.random() * 50);

// Example 5: Understanding ranges
console.log(Math.random());
console.log(Math.random() * 10);
console.log(Math.random() * 100);


// 8. Generating Random Integers
JavaScript

// Example 1: Step-by-step (1–10)
let randomInt = Math.floor(Math.random() * 10) + 1;
console.log(randomInt);

// Example 2: Dice roll
console.log(Math.floor(Math.random() * 6) + 1);

// Example 3: 1–100
console.log(Math.floor(Math.random() * 100) + 1);

// Example 4: Rating (1–5)
console.log(Math.floor(Math.random() * 5) + 1);


// 9. Random Number Formula
JavaScript

// Example 1: 1 to 10
console.log(Math.floor(Math.random() * 10) + 1);

// Example 2: 5 to 10
console.log(Math.floor(Math.random() * 6) + 5);

// Example 3: 50 to 100
console.log(Math.floor(Math.random() * 51) + 50);

// Example 4: 20 to 30
console.log(Math.floor(Math.random() * 11) + 20);

// Example 5: -10 to 10
console.log(Math.floor(Math.random() * 21) - 10);


// 10. Practical Random Applications
JavaScript

// Example 1: Dice roll
let dice = Math.floor(Math.random() * 6) + 1;
console.log("You rolled:", dice);

// Example 2: Random array item
let colors = ["red", "green", "blue", "yellow"];
console.log(colors[Math.floor(Math.random() * colors.length)]);

// Example 3: Random quiz question
let questions = ["Q1", "Q2", "Q3", "Q4", "Q5"];
console.log(questions[Math.floor(Math.random() * questions.length)]);

// Example 4: Random ID
console.log(Math.floor(Math.random() * 9000) + 1000);

// Example 5: Random percentage
console.log(Math.floor(Math.random() * 101) + "%");
