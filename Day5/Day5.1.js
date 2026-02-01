//Nested For LOOP
for(let i=1; i<=3; i++){
    for(let j=1; j<=3; j++){
        console.log(`i=${i},j=${j}`);
    }
}
//Multiplication Table
for(let i=1; i<=5; i++ ){
    for(j=1;j<=5; j++){
        console.log(`${i}x${j}=${i*j}`);
    }
}
//output
//1x1=1
//1x2=2
//1x3=3
//1x4=4
//1x5=5
//2x2=2
//2x3=2
//2x4=2
//2x5=2
//star Pattern
for(let i=1; i<=5; i++){
    let line="";
    for(let j=1; j<=i; j++){
        line+="* ";
    }
    console.log(line);
}
//Number Grid 
//1 2 3 4
//1 2 3 4
//1 2 3 4
//1 2 3 4
for(let i=1; i<=4; i++){
    let num="";
    for(let j=1; j<=4; j++){
        num+=`${j}`;
    }
    console.log(`${num} \n`);
}
//square pattern
let size=5;
for(let i=1; i<=size; i++ ){
    let row="";
    for(let j=1; j<=size; j++){
        row+="# ";  
    }
    console.log(row);
}

//2D Arrays

//Ex:1 Print all values of an 2d array
let matrix=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]
for(let i=0; i<matrix.length; i++){
    for(let j=0; j<matrix[i].length; j++)
        console.log(matrix[i][j]);
}

//Ex:2 Teams and Players
//output
// 1:// Team 1:
// Alice// - Alice
// Bob// - Bob
// 2:// Team 2:
// Charlie// - Charlie
// David// - David
// 3:// Team 3:
// Eve// - Eve
// Frank// - Frank

let teams=[
    ["Alice","Bob"],
    ["Charlie","David"],
    ["Eve","Frank"]
];
for(let i=0; i<teams.length; i++){
    console.log(`Team ${i+1}\n`);
    for(let j=0; j<teams[i].length; j++){
        console.log(teams[i][j]);
    }
}
//Ex3: Student Grades
//output
//std1 avg:84.33
//std2 avg:91.67
//std3 avg: 79.33
let grades=[
    [85,90,78],
    [92,88,95],
    [76,82,80]
];

for(i=0; i<grades.length; i++){
    let sum=0;
    for(j=0; j<grades[i].length; j++){
        sum+=grades[i][j];                     //
    }
    let avg=sum/grades[i].length;
    console.log(`Student ${i+1} average: ${avg.toFixed(2)}`)
}

//Ex:4 sum all elements in 2d array
let numb=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
];
let total=0;
for(let i=0; i<numb.length; i++){
    for(let j=0; j<numb[i].length; j++){
        total+=numb[i][j];
    }
    console.log(`Total sum: ${total}`);
}

//Ex:5 Find elements in 2d array
let data=[
    [10,20,30],
    [40,50,60],
    [70,80,90]
];
let searchFor=90;
let found=false;
for(let i=0; i<data.length; i++){
    for(let j=0; j<data[i].length; j++){
        if(data[i][j]===searchFor){
            console.log(`Found ${searchFor} at [${i}][${j}]`);
            found=true;
            break;
        }
    }
    if(found)break;
}

//nested for of
let groups=[
    ["A","B","C"],
    ["D","E"],
    ["F","G","H","I"]
];
for(let group of groups){
    for(let item of group){
        console.log(item);
    }
}

//Ex:3 Count Total Items
let inventory=[
    [10,20,15],
    [5,8],
    [30,12,25,18]
];
let TotalItems=0;
for(let newItem of inventory){
    for (let count of newItem){
        TotalItems+= count;
    }
}
console.log(`Total Items: ${TotalItems}`);

