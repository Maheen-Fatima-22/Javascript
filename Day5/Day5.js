console.log(`Numbers from 1 to 10`);
for (i = 1; i <= 10; i++) {
    console.log(i);
}
//2 Even Numbers
console.log(`Even numbers from 2 to 20`);
for (j = 2; j <= 20; j += 2) {
    console.log(j);
}
//3
console.log(`Countdown`);
for (k = 10; k >= 1; k--) {
    console.log(k);
} console.log(`Blast Of!`);
//4
console.log(`Multipication Table`);
for (l = 1; l <= 10; l++) {
    product = 7 * l;
    console.log(`7 x ${l} =`, product);
}
//5

let sum = 0;
for (let m = 1; m <= 20; m++) {
    sum = sum + m;
    console.log(`Loop running for ${m} time, Sum value is:`, sum);
}
console.log("Sum of first 20 natural numbers:", sum);

//6
for (a = 1; a <= 4; a++) {
    let row = "";
    for (b = 1; b <= 4; b++) {
        console.log(b);
    }
    console.log(row);
}
//Example
for (let i = 1; i <= 5; i++) {
    let row = "";
    for (let j = 1; j <= 5; j++) {
        row += (i ** j) + "\t";
    }
    console.log(row);
}

//8
console.log(`While loop`);
let x = 1;
while (x <= 5) {
    console.log(x)
    x = x + 1;
}
//9
let y = 1;
let sum1 =0;
while (sum1 < 50) {
    sum1 = sum1 + y;
    console.log(`Added ${y}, sum is now ${sum1}`);
    y++;
}
console.log(`Final sum is :`, sum1);
console.log(`Numbers added:`, y)