// 1. Introduction to the document Object
JavaScript

// Example 1: Show entire HTML page
console.log(document);

// Example 2: See document as HTML
console.log(document); 
// Output: Shows HTML tags like <html>, <body>, <h1>...

// Example 3: See document as a JavaScript object
console.dir(document); 
// Output: Shows properties like URL, title, body, all...


// 2. Basic Document Properties
JavaScript

// Example 1: Accessing basic properties
console.log(document.title); // Shows the page title
console.log(document.URL);   // Shows the full web address
console.log(document.body);  // Access the <body> element
console.log(document.head);  // Access the <head> element

// Example 2: Modifying the title
document.title = "New Page Title";


// 3. Selecting Elements by ID
JavaScript

// Example 1: Basic ID selection
let mainHeading_id = document.getElementById("main-heading");
console.log(mainHeading_id);

// Example 2: Selecting and logging
let description_id = document.getElementById("description");
console.dir(description_id);

// Example 3: Handling non-existent IDs
let missing_id = document.getElementById("wrong-id");
console.log(missing_id); // null


// 4. Selecting Elements by Class Name
JavaScript

// Example 1: Select all elements of a class
let images_class = document.getElementsByClassName("oldImg");
console.log(images_class); // HTMLCollection

// Example 2: Accessing specific element by index
console.log(images_class[0]); // First image
console.log(images_class[1]); // Second image

// Example 3: Iterating through an HTMLCollection
for (let img_class of images_class) {
  console.log(img_class.src); // Source of each image
}


// 5. Selecting Elements by Tag Name
JavaScript

// Example 1: Select all paragraphs
let paragraphs_tag = document.getElementsByTagName("p");
console.log(paragraphs_tag);

// Example 2: Select all buttons
let buttons_tag = document.getElementsByTagName("button");
console.log(buttons_tag.length); // Number of buttons

// Example 3: Accessing list items
let listItems_tag = document.getElementsByTagName("li");
for (let i_tag = 0; i_tag < listItems_tag.length; i_tag++) {
  console.dir(listItems_tag[i_tag]);
}


// 6. Query Selectors (Modern Method)
JavaScript

// Example 1: Select by tag
console.dir(document.querySelector("p")); // First paragraph

// Example 2: Select by ID
console.dir(document.querySelector("#description"));

// Example 3: Select by class
console.dir(document.querySelector(".oldImg")); // First matching class

// Example 4: Nested selection
console.dir(document.querySelector("div a")); // First link inside a div

// Example 5: Select all matching elements
let allLinks_query = document.querySelectorAll("p a");
console.log(allLinks_query); // NodeList of links inside paragraphs


// 7. Setting Content (innerText, textContent, innerHTML)
JavaScript

// Example 1: Using innerText
let para_cont1 = document.querySelector("p");
console.log(para_cont1.innerText); // Visible text only
para_cont1.innerText = "This text is now changed!";

// Example 2: innerText vs textContent
let div_cont2 = document.querySelector("#myDiv");
console.log(div_cont2.innerText);   // Only visible text
console.log(div_cont2.textContent); // Includes hidden text

// Example 3: Using innerHTML to add tags
let heading_cont3 = document.querySelector("h1");
heading_cont3.innerHTML = "Welcome to <u>JavaScript</u>";

// Example 4: Reading existing HTML
let box_cont4 = document.querySelector(".box");
console.log(box_cont4.innerHTML);

// Example 5: Appending content
let body_cont5 = document.querySelector("body");
body_cont5.innerHTML += "<p>New appended paragraph</p>";

// 8. Working with Attributes
JavaScript

// Example 1: Getting an attribute
let link_attr1 = document.querySelector("a");
console.log(link_attr1.getAttribute("href"));

// Example 2: Setting an attribute
link_attr1.setAttribute("href", "https://www.google.com");

// Example 3: Checking if attribute exists
console.log(link_attr1.hasAttribute("target"));

// Example 4: Removing an attribute
link_attr1.removeAttribute("target");

// Example 5: Getting class attribute
console.log(link_attr1.getAttribute("class"));


// 9. Working with Styles
JavaScript

// Example 1: Changing single style
let heading_style1 = document.querySelector("h1");
heading_style1.style.color = "red";

// Example 2: Multiple style changes
heading_style1.style.backgroundColor = "yellow";
heading_style1.style.padding = "10px";

// Example 3: Hiding an element
let box_style3 = document.querySelector(".box");
box_style3.style.display = "none";

// Example 4: Showing element again
box_style3.style.display = "block";

// Example 5: Inline style override
heading_style1.style.fontSize = "32px";


// 10. classList Property
JavaScript

// Example 1: Adding a class
let para_class1 = document.querySelector("p");
para_class1.classList.add("highlight");

// Example 2: Removing a class
para_class1.classList.remove("highlight");

// Example 3: Toggling a class
para_class1.classList.toggle("active");

// Example 4: Checking class existence
console.log(para_class1.classList.contains("active"));

// Example 5: Adding multiple classes
para_class1.classList.add("bold", "italic");


// 11. Creating and Adding Elements
JavaScript

// Example 1: Creating a new element
let newPara_create1 = document.createElement("p");
newPara_create1.innerText = "This is a new paragraph";

// Example 2: Appending element to body
document.body.append(newPara_create1);

// Example 3: Adding element inside a div
let container_create3 = document.querySelector(".container");
container_create3.append(newPara_create1);

// Example 4: Prepending element
let newHeading_create4 = document.createElement("h2");
newHeading_create4.innerText = "Prepended Heading";
document.body.prepend(newHeading_create4);

// Example 5: Removing an element
newPara_create1.remove();


// 12. Parent, Child & Sibling Elements
JavaScript

// Example 1: Access parent element
let span_pc1 = document.querySelector("span");
console.log(span_pc1.parentElement);

// Example 2: Access children
let div_pc2 = document.querySelector("div");
console.log(div_pc2.children);

// Example 3: First and last child
console.log(div_pc2.firstElementChild);
console.log(div_pc2.lastElementChild);

// Example 4: Next sibling
console.log(span_pc1.nextElementSibling);

// Example 5: Previous sibling
console.log(span_pc1.previousElementSibling);


// 13. Event Handling (Basics)
JavaScript

// Example 1: Click event
let btn_event1 = document.querySelector("button");
btn_event1.addEventListener("click", function () {
  console.log("Button clicked!");
});

// Example 2: Mouse over event
btn_event1.addEventListener("mouseover", function () {
  console.log("Mouse over button");
});

// Example 3: Double click
btn_event1.addEventListener("dblclick", function () {
  console.log("Button double clicked");
});

// Example 4: Using arrow function
btn_event1.addEventListener("click", () => {
  alert("Clicked!");
});

// Example 5: Event object
btn_event1.addEventListener("click", (event) => {
  console.log(event.type);
  console.log(event.target);
});
