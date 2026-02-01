//sec 1
//q1
let car = {
    brand: "Tesla",
    model: 'Model 3',
    year: 2024,
    color: "White"
};
console.log(car.brand);
console.log(car.year);

//q2
let movie = {
    title:"Inception",
    director:"Christopher Nolan",
    year:2010,
    rating:8.8
};
console.log(movie["director"]);
console.log(movie.rating);

//sec 8
//q1
let step1 = Math.random();
console.log(`Step 1:`, step1);
let step2 = step1 *10;
console.log(`Step 2:`,step2);
let step3 = Math.floor(step2);
console.log(`Step 3:`, step3);
let step4 = step3 +1;
console.log(`Step 4:`, step4);

//q2
let random1 = Math.floor(Math.random()*10)+1;
console.log(`Random1:`,random1);
let random2 = Math.floor(Math.random()*10)+1;
console.log(`Random 2:`,random2);
let random3 = Math.floor(Math.random()*10)+1;
console.log(`Random 3:`,random3);

//sec 9
//q1
let random_100 = Math.floor(Math.random()*100)+1;
console.log(`rANDOM BTW 100`,random_100);
let diceRolls=Math.floor(Math.random()*6)+1;
console.log(`DICE ROLLS`,diceRolls);
let rating = Math.floor(Math.random()*5)+1;
console.log(`rATINGS`,rating);
//q2
let dice =Math.floor(Math.random()*6)+1;
console.log(`Dice:`,dice);
let week = Math.floor(Math.random()*7)+1;
console.log(`week dAY:`,week);
let month=Math.floor(Math.random()*12)+1;
console.log(`mONTH IS:`,month);
let adult=Math.floor(Math.random()*(25-18+1))+18
console.log(`Age btw 18 and 25: ${adult}`);

//SEC 10
//Q1
let num=Math.floor(Math.random()*(10-5+1))+5;
let num1=Math.floor(Math.random()*(100-50+1))+50;
let num2=Math.floor(Math.random()*(1000-1+1))+1;
let num3=Math.floor(Math.random()*(10000-5000+1))+5000;
console.log(`Num btw 5 to 10:`,num);
console.log(`Num btw 50 to 100:`,num1);
console.log(`Num btw 1 to 1000:`,num2);
console.log(`Num btw 5000 to 10000:`,num3);

//sec 11
//q1
let colors = ["red", "green", "blue", "yellow", "purple"];
let arrIndex=Math.floor(Math.random()*colors.length)
console.log(`Now Color is:`,colors[arrIndex]);
//q2
let foods = ["Pizza", "Burger", "Pasta", "Sushi"];
let foodIndex=Math.floor(Math.random()*foods.length);
console.log(`Today's Special: ${foods[foodIndex]}`);

//sec 12
//q1
let players = [
    {name: "Alice", score:0},
    {name: "Bob", score:0},
    {name: "Charlie", score:0}
];
let alice_dice =Math.floor(Math.random()*6)+1;
let bob_dice =Math.floor(Math.random()*6)+1;
let charlie_dice =Math.floor(Math.random()*6)+1;
console.log(`Alice dice roll value is: ${alice_dice}`);
console.log(`Bob dice roll value is: ${bob_dice}`);
console.log(`Charlie dice roll value is: ${charlie_dice}`);

//q2
let products=[
    {name:"Phone",price:20000,discount:0},
    {name:"Laptop",price:50000,discount:0}
];
let phoneDiscount=Math.floor(Math.random()*(20-5+1))+5;
let laptopDiscount=Math.floor(Math.random()*(20-5+1))+5;
console.log(`You got discount on your purchase of ${products[0].name} is ${phoneDiscount}%`);
console.log(`You got discount on your purchase of ${products[1].name} is ${laptopDiscount}%`);

//sec 14
//q1
let students=[
    {name:"Emma",math:0,scienxe:0},
    {name:"Liam",math:0,scienxe:0},
    {name:"Olivia",math:0,scienxe:0}
];
let Emma_mathRandom=Math.floor(Math.random()*(100-60+1))+60;
let Emma_scienceRandom=Math.floor(Math.random()*(100-60+1))+60;
let Liam_mathRandom=Math.floor(Math.random()*(100-60+1))+60;
let Liam_scienceRandom=Math.floor(Math.random()*(100-60+1))+60;
let Olivia_mathRandom=Math.floor(Math.random()*(100-60+1))+60;
let Olivia_scienceRandom=Math.floor(Math.random()*(100-60+1))+60;
console.log(`Student ${students[0].name} Math score is ${Emma_mathRandom}`);
console.log(`Student ${students[0].name} Science score is ${Emma_scienceRandom}`);
console.log(`Student ${students[1].name} Math score is ${Liam_mathRandom}`);
console.log(`Student ${students[1].name} Science score is ${Liam_scienceRandom}`);
console.log(`Student ${students[2].name} Math score is ${Olivia_mathRandom}`);
console.log(`Student ${students[2].name} Science score is ${Olivia_scienceRandom}`);

//q2
let tickets=[];
for(i=1;i<=5;i++){
    tickets.push(Math.floor(Math.random()*(9999-1000+1))+1000)
}
console.log(tickets);
let winNumber=Math.floor(Math.random()*tickets.length);
console.log(`Winning Number is: ${tickets[winNumber]}`);
