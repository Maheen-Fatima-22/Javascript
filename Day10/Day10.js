console.log(document);
console.dir(document)

//SELECTING BY ID
//EX 1: SELECT MAIN IMG
let mainImg = document.getElementById("mainImg");
console.log(mainImg);

//EX 2: SELECT HEADING
let heading = document.getElementById("heading1");
console.log(heading);

//EX 3: CHECK IF ELEMENT EXIST
let element = document.getElementById("nonexistent")
console.log(element); //output: null

//4.SELECTING ELEMENTS BY CLASS NAMES
//EX 1: SELECT ALL AMALL IMAGES
let oldImage = document.getElementsByClassName("oldImg");
console.log(oldImage);  //returns collection of image
console.log(oldImage.length);

//EX 2: ACCESS INDIVIDUAL ELEMENTS
let oldImages = document.getElementsByClassName("oldImg")
console.log(oldImages[0]); //returns first img source
console.log(oldImages[1]);
console.log(oldImages[2]);

//EX 3: LOOP THROUGH THE COLLECTION
let oldImages2 = document.getElementsByClassName("oldImg")
for(let i = 0; i< oldImages2.length; i++){
    console.log(oldImages2[i]);
}

//EX 4: SELECT BOX LINKS
let boxLinks = document.getElementsByClassName("boxLink")
console.log(boxLinks);

//5. Selecting Elements by Tag Name
//Example 1: Select All Paragraphs
let paragraphs = document.getElementsByTagName("p")
console.log(paragraphs);

//EX 2: COUNT ELEMENT
let paragraphs2 = document.getElementsByTagName("p")
console.log(paragraphs2.length);

//EX 3: SELECT ALL LINKS
let allLinks = document.getElementsByTagName("a")
console.log(allLinks);
console.log(allLinks.length);

//EX 4: SELECT ALL IMGS
let allImages= document.getElementsByTagName("img")
console.log(allImages);

//QUERY SELECTORS
//EX 1: SELECT BY ID
let heading2 = document.querySelector("#heading1")
console.log(heading2);

//Example 2: Select by Class (First Match Only)
let firstOldImage = document.querySelector(".oldImg")
console.log(firstOldImage);

//EX 3: Select All Elements with querySelectorAll
let allOldImages = document.querySelectorAll(".oldImg")
console.log(allOldImages);

//Example 4: Select by Tag
let firstPara = document.querySelector("p")
console.log(firstPara);

//Example 5: Complex Selectors (Links Inside a Specifi c Div)
let boxLinks1 = document.querySelectorAll(".box a")
console.log(boxLinks1);

//8.Inner Text
//EX 1: Get Visible Text
let para = document.querySelector("#description");
console.log(para.innerText);

//EX2: Change Heading Text
let headingNew = document.querySelector("#heading1");
headingNew.innerText = "Our Amazing Solar System";

//Ex 3: Get Text from Multiple Elements
let firstPara1 = document.querySelector("p")
console.log(firstPara1.innerText);

//Text Content: shows all text inside an element, including hidden content and extra whitespace, exactly as writtenin the HTML source.
{
//Example 1: Get All Text Content
let para = document.querySelector("#description");
console.log(para.textContent);

//Example 2: Change Text Content
let heading = document.querySelector("h1")
heading.textContent = "Welcome to Space"

//Example 3: Compare with innerText
let element = document.querySelector("#description");
console.log(element.innerText);
console.log(element.textContent);
}

// 10.Inner HTML
{
//Example 1: See the HTML Structure
let para = document.querySelector("p")
console.log(para.innerHTML);

//Example 2: Add HTML Tags
let heading = document.querySelector("#heading1")
heading.innerHTML = "<u>The Solar System</u>"

//Example 3: Add Complex HTML
let headingNew = document.querySelector("h1")
headingNew.innerHTML = "The <span style='color:gold'>Solar></span>"

//Example 4: Read Links from Paragraph
let para1 = document.querySelector("p");
console.log(para1.innerHTML);
}

//Practice Excericise
{
//1
let mainImg = document.getElementById("mainImg")
console.log(mainImg);

//2
let allImg = document.getElementsByClassName("oldImg")
console.log(allImg);

//3
let paras = document.getElementsByTagName("p")
console.log(paras);

//4
let descPara = document.querySelector("#description")
console.log(descPara);

//5
let allLinks = document.querySelectorAll(".box a")
console.log(allLinks);
}

//2. CONTENT MANIPULATION
{
//1
let heading = document.getElementById("#heading1")
console.log(heading.innerText);

//2
heading.innerText ="Exploring Our Solar System"

//3
let firstPara = document.querySelector("p")
console.log(firstPara.innerHTML);

//4
let firstH2 = document.querySelector("h2");
firstH2.innerText = "⭐ " + firstH2.innerText;


//5
let descriptionPara = document.querySelector("#description");
console.log("Description paragraph text:", descriptionPara.innerText);
}

//Exercise 3: Combining skills
{
// 1. Select all images with class "oldImg"
let oldImages = document.getElementsByClassName("oldImg");

// 2. Log how many images you found
console.log("Number of old images:", oldImages.length);

// 3. Select the first paragraph and get its text
let firstParagraph = document.querySelector("p");
console.log("First paragraph text:", firstParagraph.innerText);

// 4. Change the main heading using innerHTML to include <strong> tags
let mainHeading = document.getElementById("heading1");
mainHeading.innerHTML = "<strong>Welcome to the Solar System</strong>";

// 5. Select all boxLinks and log their count
let boxLinks = document.querySelectorAll(".box a");
console.log("Number of box links:", boxLinks.length);
}