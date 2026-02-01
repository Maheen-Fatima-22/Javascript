// 1. Manipulating Attributes

// Example 1: Get the ID of an element
let solarImg_attr1 = document.querySelector('img');
let idName_attr1 = solarImg_attr1.getAttribute('id');
console.log(idName_attr1); // Output: "mainImg"

// Example 2: Change the ID
let solarImg_attr2 = document.querySelector('img');
solarImg_attr2.setAttribute('id', 'galaxyImg');
// The image now has id="galaxyImg" instead of id="mainImg"

// Example 3: Change the image source
let solarImg_attr3 = document.querySelector('img');
solarImg_attr3.setAttribute('src', 'assets/earth.jpg');
// The image now shows earth.jpg

// Example 4: Change link destination
let link_attr4 = document.querySelector('a');
link_attr4.setAttribute('href', 'https://www.nasa.gov');

// Example 5: Working with classes
let heading_attr5 = document.querySelector('h1');
heading_attr5.setAttribute('class', 'main-title');


// 2. Styling Elements (Inline Style)

// Example 1: Change text color
let heading_style1 = document.querySelector('h1');
heading_style1.style.color = "purple";

// Example 2: Change background color (camelCase)
let box_style2 = document.querySelector('.box');
box_style2.style.backgroundColor = "yellow";

// Example 3: Multiple style changes
let para_style3 = document.querySelector('p');
para_style3.style.fontSize = "20px";
para_style3.style.fontWeight = "bold";
para_style3.style.marginTop = "50px";

// Example 4: Hide and Show
let img_style4 = document.querySelector('img');
img_style4.style.display = "none"; // Hides the image

// Example 5: Reading inline styles
let div_style5 = document.querySelector('div');
console.log(div_style5.style.color); // Only works for inline styles


// 3. Using classList (Best Practice for Styling)

// Example 1: Add a class
let heading_class1 = document.querySelector('h1');
heading_class1.classList.add("green", "underline");

// Example 2: Remove a class
let box_class2 = document.querySelector('.box');
box_class2.classList.remove("old-style");

// Example 3: Toggle a class (on/off)
let btn_class3 = document.querySelector('button');
btn_class3.classList.toggle("active");

// Example 4: Check if class exists
let hasClass_class4 = heading_class1.classList.contains("main-title");
console.log(hasClass_class4); // true or false

// Example 5: Replace a class
let info_class5 = document.querySelector('.info');
info_class5.classList.replace("old-class", "new-class");


// 4. Navigation (Parent, Children, Sibling)

// Example 1: Find parent
let link_nav1 = document.querySelector('a');
console.log(link_nav1.parentElement); // Parent element

// Example 2: Count children
let box_nav2 = document.querySelector('.box');
console.log(box_nav2.childElementCount); // Number of children

// Example 3: Access specific child
let list_nav3 = document.querySelector('ul');
console.log(list_nav3.children[0]); // First <li>

// Example 4: Sibling Navigation
let firstPara_nav4 = document.querySelector('p');
console.log(firstPara_nav4.nextElementSibling); // Next sibling element

// Example 5: Chaining navigation
let start_nav5 = document.querySelector('span');
let grandparent_nav5 = start_nav5.parentElement.parentElement;


// 5. Adding and Removing Elements

// Example 1: Add a new paragraph (Basic)
let newPara_dom1 = document.createElement('p');
newPara_dom1.innerText = "I am a new paragraph!";
let body_dom1 = document.querySelector('body');
body_dom1.appendChild(newPara_dom1);

// Example 2: Add element to specific container
let newBtn_dom2 = document.createElement('button');
newBtn_dom2.innerText = "Click Me";
let box_dom2 = document.querySelector('.box');
box_dom2.appendChild(newBtn_dom2);

// Example 3: Adding at the start (prepend)
let list_dom3 = document.querySelector('ul');
let newItem_dom3 = document.createElement('li');
newItem_dom3.innerText = "New First Item";
list_dom3.prepend(newItem_dom3);

// Example 4: insertAdjacentElement (Positioning)
let btn_dom4 = document.querySelector('button');
let label_dom4 = document.createElement('span');
label_dom4.innerText = "Note: ";
btn_dom4.insertAdjacentElement('beforebegin', label_dom4);

// Example 5: Remove an element
let oldImg_dom5 = document.querySelector('.oldImg');
oldImg_dom5.remove(); // Deletes it from the page
