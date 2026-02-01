//1. Manipulating Attributes
// {
//Example 1: Get the ID of an element
// let solarImg = document.querySelector('img')
// let idName = solarImg.getAttribute('id')
// console.log(idName);

// //Example 2: Change the ID

// solarImg.setAttribute('id','galaxyImg')
// console.log("Ex 2:",idName);

// //Example 3: Change the image source
// solarImg.setAttribute('src','earth.jpg')

// //Example 4: Get and change a link's href
// let link = document.querySelector('a')
// console.log(link.getAttribute('href'));
// link.setAttribute('href','https://nasa.gov')

// //Example 5: Check if an attribute exists
// let heading = document.querySelector('h1')
// let headId = heading.getAttribute('id')
// console.log(headId);
// }

//2.Manipulating Style (Inline)
// {
// //Example 1: Change text color
// let heading1 = document.querySelector('h1')
// heading1.style.color = 'orange';

// //Example 2: Change background color (camelCase!)
// heading1.style.backgroundColor = 'black'

// //Example 3: Change multiple styles
// let para = document.querySelector('p')
// para.style.color = 'white'
// para.style.fontSize = '20px'
// para.style.padding = '15px'

// //Example 4: Change image size
// let img = document.querySelector('img')
// img.style.width = '500px'
// img.style.borderRadius = '10px';

// //Example 5: Hide an element
// let box = document.querySelector('.box')
// box.style.display = 'none';
// }

//3.The classList Property
// {
// // Example 1: Add a class
// let para = document.querySelector('p');
// para.classList.add('green');

// //Example 2: Remove a class
// para.classList.remove('green');

// //Example 3: Check if a class exists
// console.log(para.classList.contains('green'));

// //Example 4: Toggle a class
// para.classList.toggle('green');
// para.classList.toggle('green');

// //Example 5: Toggle on button click
// let box1 = document.querySelector('.box')
// let btn1 = document.querySelector('button')
// btn1.addEventListener('click',function(){
//     box1.classList.toggle('highlight');
// })
// }

//4. Navigation (DOM Traversal)
// {
// //Example 1: Find all children of an element
// let box2 = document.querySelector('.box')
// let boxChildren = box2.children;
// console.log(boxChildren);

// //Example 2: Navigate from child to parent
// let list = document.querySelector('ul')
// console.log(list.parentElement);

// //Example 3: Get the next sibling
// let firstItem = list.children[0];
// let secondItem = firstItem.nextElementSibling;
// console.log(secondItem.innerText);

// //Example 4: Access first and last child
// console.log(box2.children[0]);
// console.log(box2.children[box2.children.length - 1]);

// //Example 5: Navigate through multiple siblings
// let h1 = document.querySelector('#heading1')
// let nextEl = h1.nextElementSibling;
// let afterThat = nextEl.nextElementSibling;
// console.log(afterThat.innerText);
// }

//5. Adding Elements to the Page
{
// Example 1: Create and add a button
let newBtn = document.createElement('button')
newBtn.innerText = "Explore Universe!";

let box = document.querySelector('.box');
box.appendChild(newBtn);

//Example 2: Add element to the start
let heading = document.createElement('h3');
heading.innerText = "Welcome to Space!";
let body = document.querySelector('body');
body.prepend(heading);

//Example 3: Create a paragraph with styling
let newPara = document.createElement('p');
newPara.innerText = "The universe is vast and mysterious.";
newPara.style.color = 'cyan';
newPara.style.fontSize = '18px';
let box2 = document.querySelector('.box');
box2.appendChild(newPara);

//Example 4: Using insertAdjacentElement (precise placement)
let badge = document.createElement('span');
badge.innerText = " 🌟 New!";
let heading2 = document.querySelector('h1');
heading2.insertAdjacentElement('beforeend', badge);

//Example 5: Add multiple elements
let list = document.querySelector('ul');
let item1 = document.createElement('li');
item1.innerText = "Neptune: Ice Giant";
let item2 = document.createElement('li');
item2.innerText = "Uranus: Ice Giant";
list.appendChild(item1);
list.appendChild(item2);
}

//6. insertAdjacentElement Positions
{
//Example 1: Add before an element
// let warning = document.createElement('p');
// warning.innerText = "⚠️ Content may change";
// let desc = document.querySelector('#description');
// desc.insertAdjacentElement('beforebegin', warning);

//Example 2: Add inside, at the start
let icon = document.createElement('span');
icon.innerText = "🌍 ";
let heading = document.querySelector('h1');
heading.insertAdjacentElement('afterbegin', icon);

//Example 3: Add inside, at the end
let arrow = document.createElement('span');
arrow.innerText = " →";
let heading3 = document.querySelector('h2');
heading3.insertAdjacentElement('beforeend', arrow);
}

//7. Removing Elements from the Page
{
//Example 1: Remove an element (Modern)
let oldImg = document.querySelector('.oldImg');
oldImg.remove();

//Example 2: Remove using parent (Old way)
let imageContainer = document.querySelector('.images');
let oldImg2 = document.querySelector('.oldImg');
imageContainer.removeChild(oldImg2);

// Example 3: Remove all images with a class
let oldImages = document.querySelectorAll('.oldImg');
for (let img of oldImages) {
img.remove();
}

// Example 4: Remove on button click
let btn = document.querySelector('button');
let box = document.querySelector('.box');
btn.addEventListener('click', function() {
box.remove(); // Box disappears when button is clicked
});

// Example 5: Remove a specific child
let list = document.querySelector('ul');
let firstItem = list.children[0];
firstItem.remove(); 
}

//PRACTICE EXEERCISES
//Exercise 1: Change Attributes
// {
// // 1. Select the main image
// // 2. Change its src to a different space image URL
// // 3. Change its id to "spaceImage"
// let solarImg = document.querySelector('img')
// console.log(imgId);
// let imgId = solarImg.getAttribute('id');
// solarImg.setAttribute('id','spaceImg');
// }

//Exercise 2: Style Elements
// {
// // 1. Select the h1 heading
// // 2. Change its color to cyan
// // 3. Add a background color of black
// // 4. Add padding of 20px

// let heading2 = document.querySelector('h1')
// heading2.style.color = 'cyan';
// heading2.style.backgroundColor = 'black';
// heading2.style.padding = '20px';
// }

//Exercise 3: Use classList
// {
// // 1. Select the first paragraph
// // 2. Add a class called "highlight"
// // 3. Check if it contains "highlight"
// // 4. Toggle the class twice

// let para = document.querySelector('p')
// console.log(para.classList);
// para.classList.add('highlight')
// console.log(para.classList.contains('highlight'));
// para.classList.toggle('highlight')
// para.classList.toggle('highlight')
// }

//Exercise 4: Navigate the DOM
// {
// // 1. Select the .box div
// // 2. Get all its children
// // 3. Find the parent of the ul
// // 4. Get the next sibling of the h1

// let box = document.querySelector('.box')
// console.log(box.children);
// let parent = document.querySelector('ul')
// console.log(parent.parentElement);
// let h1 = document.querySelector('h1')
// console.log(h1.nextElementSibling);
// }

//Exercise 5: Add & Remove Elements
{
// 1. Create a new h3 with text "Created by JS"
// 2. Add it before the #description paragraph
// 3. Create a button with text "Click Me"
// 4. Add it to the .box div
// 5. Remove all images with class .oldImg

let head3 = document.createElement('h3')
head3.innerText = "<b>Created by <i>JS</i><b>";
h3.style.backgroundColor = "white"
let descP = document.querySelector('#description')
descP.insertAdjacentElement('beforebegin',h3)

let newBtn = createElement('button')
newBtn.innerText = "Click Me!";
let box = document.querySelector('.box')
box.insertAdjacentElement('afterend', newBtn)

let oldImages = document.querySelectorAll('.oldIMg')
oldImages.remove();
}
