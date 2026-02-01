//JavaScript Day 4: String Methods & Arrays - Assignment
//Section 1: String Methods (.trim(), Case Conversion)
//Question 1:
console.log(`Question 1:`);
let userInput = " HeLLo JaVaScRiPt ";
cleanInput = userInput.trim().toLowerCase();
console.log(`userInput: `, userInput);
console.log(`cleanInput: `, cleanInput);
//Question 2:
console.log(`Question 2:`);
let email = " USER@EXAMPLE.COM  ";
let formattedEmail = email.trim().toLowerCase();
console.log(`email:`,email);
console.log(`Formatted Email:`,formattedEmail);
//Section 2: indexOf() Method
//Question 3:
console.log(`Section 2: indexOf() Method`);
console.log(`Question 1:`);
let sentence = "JavaScript is awesome and JavaScript is fun";
console.log(`position of the word "awesome":`,sentence.indexOf("awesome"));
console.log(`position of the fi rst occurrence of "JavaScript":`,sentence.indexOf("JavaScript"));
console.log(`Python value in sentence:`,sentence.indexOf("Python"));
//Question 2
console.log(`Question 2:`);
let message = "Welcome to coding class";
console.log(`coding index in message varaible:`, message.indexOf("coding"));
if("coding" || nessage.indexOf("coding")){
    console.log(`Found Coding`);
}else{
    console.log(`Coding Not Found`);
}
//section 3: Method Chaining
console.log(`section 3: Method Chaining`);
//Question 1:
console.log(`Question 1:`);
let rawData = " MESSY iNpuT ";
let processedData = rawData.trim().toLowerCase();
console.log(`rawData:`,rawData);
console.log(`processedData:`,processedData);
//QUESTION 2
console.log(`Question 2:`);
let password = " MyP@ssw0rd123 ";
console.log(`Password:`,password);
let securePassowrd = password.trim().toLowerCase().slice(0,9);    
console.log(`securePassword:`,securePassowrd);
//Section 4: String Slicing
console.log(`Section 4: String Slicing`);
//Question 1
console.log(`Question 1`);
let fullName = "Alexander Hamilton";
console.log(`fullName:`,fullName);
let firstName = fullName.slice(0,10);
console.log(`firstName:`,firstName);
let lastName = fullName.slice(10);
console.log(`Last Name:`,lastName);
//Question 2
console.log(`Question 2`);
let phone = "9876543210";
console.log(`phone:`,phone);
let areaCode=phone.slice(0,3);
let lastFour=phone.slice(6);
console.log(`Area Code: ${areaCode}, Last Four: ${lastFour}`);
//Section 5: Replace Method
console.log(`Section 5: Replace Method`);
//Question 1:
console.log(`Question 1:`);
let announcement = "The event will happen on Monday and Monday only";
console.log(`Announcement(before changes):`,announcement);
let updatedAnnouncemnet = announcement.replace("Monday","Friday");
console.log(`Updated Announcemnet(after changes):`,updatedAnnouncemnet);
//Question 2
console.log(`Question 2`);
let template = "Hello NAME, welcome to our website";
console.log(`template:`,template);
let personalizedmsg = template.replace("NAME","Alice");
console.log(`Personalised Message:`,personalizedmsg);
//Section 6: Basic Arrays
//Question 1
let colors=["red","green","blue","yellow"];
console.log(`Colors:`,colors);
console.log(`Array of Colors:`,colors[0]);
console.log(`Last Color:`, colors[colors.length-1]);
console.log(`Total no. of colors:`,colors.length);
//Question 2 
console.log(`Question 2`);
let scores=[85, 92, 78, 90, 88];
console.log(`Scores:`,scores);
console.log(`score at index 2:`,scores[2]);
scores[0]=95;
console.log(`Modified Array:`, scores);
let sum = scores[0] + scores[1];
console.log(`Sum of first two scores:`, sum);



