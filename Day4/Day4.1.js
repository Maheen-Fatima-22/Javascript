//4.1: Advanced Array Methods - Assignment
//Section 1: Array slice() Method
//Question 1
console.log(`Question 1:`);
let numbers = [10,20,30,40,50,60,70];
let midnum = numbers.slice(2,5);
let last3num = numbers.slice(-3);
console.log(`Numbers(original array:)`,numbers);
console.log(`Middle Number using Slice:`,midnum);
console.log(`Last 3 Numbers:`,last3num);
//Question 2
console.log(`Question 2:`);
let songs = ["Song1", "Song2", "Song3", "Song4", "Song5", "Song6"];
let morningPlaylist = songs.slice(0,3);
let eveningPlayslist = songs.slice(-2);
let negIndex = songs.slice(-5);
console.log(`Songs:`,songs);
console.log(`Morning Playlsit:`,morningPlaylist);
console.log(`Evening Playlist:`,eveningPlayslist);
console.log(`Songs except 1 song:`,negIndex);

//Section 2: Advanced splice() Usage
//Question 1
console.log(`Section 2: Advanced splice() Usage \n Question 1`);
let colors = ["red", "green", "blue", "yellow", "purple", "orange"];
let removedElements = colors.splice(2,2);
console.log(`Colors(Modified Array):`,colors);
console.log(`Removed Elements:`,removedElements);
//Question 2
console.log(`Question 2:`);
let nums = [1, 2, 3, 7, 8, 9];
nums.splice(3, 0, 4, 5, 6);
console.log(nums);
//Section 3: Array sort() Method
//Question 1
console.log(`qSection 3: Array sort() Method \n Question 1:`);
let fruits = ["banana", "apple", "mango", "cherry", "orange"];
let sortFruits = fruits.sort();
console.log(`Fruits arrays sorted Alphabetically:`,sortFruits);
let num = [5,10,1,100,25];
num.sort()
console.log(`Numbers sorted as Strings:`,num);
//Question 2
console.log(`Question 2:`);
let scores = [78, 92, 85, 88, 95, 73];
console.log(`Before sorting:`,scores);
let asc = scores.sort((a, b) => a - b);
console.log(`Scores in Ascending Order:`,asc);
let desc = scores.sort((a, b) => b - a);
console.log(`Scores in Descending Order:`,desc);
//Section 4: Array join() Method
//Question 1
console.log(`Section 4: Array join() Method\n Question 1`);
let words = ["JavaScript", "is", "awesome"];
console.log(`Words before using join():`,words);
let sp_words = words.join(" ");
console.log(`Words with space Join():`,sp_words);
let hyp_words = words.join("-");
console.log(`Words with Hyphen(-) Join():`,hyp_words);
let no_words = words.join("");
console.log(`Words join without space:`,no_words);
//Question 2
console.log(`Question 2:`);
let dateArray = ["2024", "12", "25"];
console.log(`Date before Formatting: `,dateArray);
let slashDate = dateArray.join("/");
console.log(`Date in / join:`,slashDate);
let hypDate = dateArray.join("-");
console.log(`Date in Hyphen Join:`,hypDate);
let time = ["14", "30", "00"];
let colTime = time.join(":");
console.log(`Time in Colon(:) Join:`,colTime);
//Section 5: Array toString() Method
console.log(`Section 5: Array toString() Method \n Question 1 `);
let newnum = [1, 2, 3, 4, 5];
let newnum1 = newnum.toString();
console.log(`Original array type:`,typeof newnum);
console.log(`Array in Conversion to String, type is:`,typeof newnum1);
let newnum2 = newnum.join();
console.log(`Array in Conversion to Join, type is:`,typeof newnum2);
//Question 2 
let grid = [[1, 2], [3, 4], [5, 6]];
let grid1 = grid.toString();
console.log(grid);
console.log(typeof grid);
console.log(grid1);
console.log(typeof grid1);
let grid2 = grid.join();
console.log(grid2);
console.log(typeof grid2);
//no change in join and string both type of are string and does same action

//Section 6: Array() Constructor
//Q1
let arr1 = new Array();
let arr2 = new Array(5);
let arr3 = new Array(10,20,30);
console.log(arr1);
console.log(arr1.length);
console.log(arr2);
console.log(arr2.length);
console.log(arr3);
console.log(arr3.length);
//Q2
let myarr = new Array(4);
myarr[0]="a";
myarr[1]="b";
myarr[2]="c";
myarr[3]="d";
console.log(myarr);
let myarr2 = ["a", "b", "c", "d"];
console.log(myarr2);
//array without manually is easy to create

//Section 7: Array.isArray() Method
//q1
let ar=[1,2,3];
console.log(`Array:`,Array.isArray(ar));
console.log(`is 'hello' array:`,Array.isArray ("hello"));
console.log(`is 123 Array:`,Array.isArray (123));
console.log(`is {name: "John"} array:`,Array.isArray({name: "John"}));
//q2
let data = [1,2,3];
console.log(`is data an array:`,Array.isArray(data));
if (Array.isArray(data)){
    console.log("Its an array with "+ data.length + " elements");
}else{
    console.log(`Not an array`);
}
let greet ="hello";
console.log(`is "hello" an array:`,Array.isArray(greet));
if (Array.isArray(greet)){
    console.log("Its an array with "+ greet.length + " elements");
}else{
    console.log(`Not an array`);
}
//Section 8: Multi-dimensional Arrays - Part 1
//q1
let matrix=[
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(`element at row 0, column 2:`,matrix[0][2]);
console.log(`element at row 2, column :`,matrix[2][0]);
console.log(`center element:`,matrix[1][1]);
matrix[1][1]=50
console.log(matrix);

//q2
let seats = [
    ["Alice","Bob", "Charlie"],
    ["David","Eve","Frank"]
];
console.log(`sitting at row 0, column 1:`,seats[0][1]);
console.log(`sitting at row 1, column 2:`,seats[1][2]);
seats[0][0]="Frank";
seats[1][2]='Alice';
console.log(seats);

//Section 9: Multi-dimensional Arrays - Part 2
//q1
let grades = [
    ["John",85,90,88],
    ["Sarah",92,88,95],
    ["Mike",78,85,80]
];
console.log(grades[0][1]);
console.log(grades[1][1]);
let mikeScore = grades[1][1]+grades[1][2]+grades[1][3];
console.log(mikeScore);
//q2
let game= [
    ["X","O","X"],
    ["O","X","X"],
    ["O","X","X"]
];
console.log(game[0][0]);
console.log(game[1][1]);
game[2][2]="O";
console.log(`First Row:`,game[0]);
console.log(`Second Row Row:`,game[1]);
console.log(`Third Row:`,game[2]);
//sec 10
//q1
let items = [10, 20, 30, 40, 50];
console.log(items.length);
items.length=3;
console.log(items);
console.log(items[4]);
//q2
let nnum=[1,2,3];
nnum[10]=99;
console.log(`Array and its Length:`,nnum, nnum.length);
console.log(nnum[5]);
//empty slots areundefined

//sec 11
//q1
let words1 = [" hello ", " WORLD ", " JavaScript "];
let word2 = [];
word2.push(words1[0].trim().toLocaleLowerCase());
word2.push(words1[1].trim().toLocaleLowerCase());
word2.push(words1[2].trim().toLocaleLowerCase());
word2.sort();
let result = word2.join();
console.log(result);
//q2
let morningTasks = ["Exercise", "Breakfast", "Study"];
let eveningTasks = ["Dinner", "Reading", "Sleep"];
let tasks = morningTasks.concat(eveningTasks);
console.log(tasks);
tasks.splice(3,0,"Lunch");
tasks.sort();
console.log(tasks);

//sec 12
//q1
let original=[1,2,3,4,5];
let ref= original;
let copy = original.slice();
ref[0]=99;
copy[0]=88;
console.log(original);
console.log(ref);
console.log(copy);

//q2
let colors1 = ["red", "green", "blue"];
let palette1 = colors1;
let palette2 = colors1;
palette1.push("yellow")
console.log(colors1);
console.log(palette1);
console.log(palette2);
//all 3 have yellow because the palette 1 and palette 2 points to colora 1 any change in any of the variable will reflect in the other 2 as same because they use same reference for them

//sec 13
//q1
let n = [1,2,3,4,5];
console.log(n);
n.shift(0);
console.log(n);
n.push(1);
console.log(n);
n.shift(1);
console.log(n);
n.push(2)
console.log(n);

//q2
let items1 = ["apple", "banana", "cherry", "date", "banana"]
let index = items1.indexOf("banana")
console.log(index);
items1.splice(1,1)
console.log(`Modified Array:`,items1);
let Banana = items1.includes("banana")
console.log(Banana);

//sec 14
//q1
// let data1=[5,10,15,20,25]
// // let index1=7
// if (data1[7] < data1.length){
//     console.log(data1[7]);
// }else{
//     console.log(`Index not found`);
// }
// if (data1[2] < data1.length){
//     console.log(data1[2]);
// }
// else{
//     console.log(`Index not found`);

// }

let data1 = [5, 10, 15, 20, 25];

// Check index 7
let index1 = 7;
if (index1 >= 0 && index1 < data1.length) {
  console.log(`Value at index ${index1}:`, data1[index1]);
} else {
  console.log(`Index ${index1} out of bounds`);
}

// Check index 2
let index2 = 2;
if (index2 >= 0 && index2 < data1.length) {
  console.log(`Value at index ${index2}:`, data1[index2]);
} else {
  console.log(`Index ${index2} out of bounds`);
}

//q2
let input=[1,2,3]
if((Array.isArray(input) && input.length>0)){
    console.log(`First Element:`,input[0]);
}else{
    console.log(`The given input is not an array`);
}
if((Array.isArray("hello") && input.length>0)){
    console.log(`First Element:`,"hello.indexOf(0)");
}else{
    console.log(`The given input is not an array`);
}

////sec 15
let cart = []
cart.push("Laptop")
cart.push("Mouse")
cart.push("Keyboard")
console.log(`Total number of itmes:`,cart.length);
let lastRemoved = cart.pop()
console.log(cart.join(","));

//q2
let highScores = [150, 200, 180, 220, 190]
highScores.sort((a,b) => b-a)
console.log(highScores);
console.log(`Top Score:`,highScores[0]);
let top3=highScores.slice(0,3)
console.log(`Top 3 Scores:`,top3.join("|"));

//sec 16
//q1
let allScores = [85, 92, 78, 95, 88, 73, 90]
let copyAllScores = allScores.slice()
copyAllScores.sort((a,b)=>a-b)
console.log(copyAllScores);
copyAllScores.shift()
copyAllScores.pop()
console.log(copyAllScores);
let SumAllScores=copyAllScores[0]+copyAllScores[1]+copyAllScores[2]+copyAllScores[3]+copyAllScores[4]
let AvgAllScores=SumAllScores/copyAllScores.length
console.log(SumAllScores);
console.log(AvgAllScores);

//q2
let sparse=[1,2,3,4,5,6]
console.log(sparse);
console.log(`LENGT OF ARRAY:`,sparse.length);
// let ind2 = sparse[2];
console.log(`Index 2 item:`,sparse[2]);
sparse.push(7)
console.log(`Modified Array:`,sparse);
console.log(`Modified Array Length:`,sparse.length);
