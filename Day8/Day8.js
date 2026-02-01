//Day 8 Assignment
//Part 1: this keyword
// Question 1: Create a Car Object
let car = {
    brand: "Toyota",
    model: "Camry",
    price: 25000,
    displayInf(){
        console.log("Brand: ",this.brand, "Model: ",this.model,"Price: $",this.price);
    },
    applyDiscount(percentage){
        let discount=(this.price*percentage)/100;
        console.log(`The price after applied ${percentage} discount is:`, this.price-discount);
    }
}
car.displayInf();
car.applyDiscount(10);

//Quesion 2
let student= {
    name: "Alice",
    subjects: [
        {name:"Math" ,marks:85},
        {name:"Science" ,marks:90 },
        {name:"English" ,marks: 88}
    ],
    calculateAverage(){
        let totalMarks=0;
        for(let i=0; i<this.subjects.length; i++){
            totalMarks+=this.subjects[i].marks;
        }
        return totalMarks/this.subjects.length;
    },
    displayReport(){
        const average=this.calculateAverage();
        console.log("Student Name:", this.name);
        console.log("Average MArks:",average.toFixed(2));
    }
}
student.calculateAverage();
student.displayReport()
