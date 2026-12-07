




// Assignment 1

// Convert the following traditional functions into arrow functions using implicit returns wherever possible.
// function greet(name) {
//     return `Hello, ${name}!`;
// }

// function multiply(a, b) {
//     return a * b;
// }

// function isEven(number) {
//     return number % 2 === 0;
// }

// function getMessage() {
//     return "Welcome to JavaScript";
// }



/******************************************************* Assignment 1 Answer */
// const greet =(name) => `Hello, ${name}!`;


// const multipy = (a, b) => {a * b};


// const isEven =(number) => {number% 2 ===0};


// const getMessage = () => `Welcome to javaScript`; 


//  console.log(greet(Ruth));
// console.log(multiply(2, 5));
// console.log(isEven(100));
// console.log(getMessage);



/*
   Assignment 2

Write an arrow function named createOrderSummary that accepts three parameters: customer, price, and quantity.
 Requirements:
 1. Calculate the subtotal by multiplying the price by the quantity.
 2. Apply a 10% discount if the subtotal is at least ₦100,000.
 3. Calculate the final amount after the discount.
 4. Return an object containing the customer name, subtotal, discount amount, and final amount.
 5. Use let and const appropriately.

*/ 
// Asignment 2 Answer

const deliveryFee = (distance, orderAmount) => {
    const baseDelivery = 1000;
    const kilometre =  200;
    totalDelivery = baseDelivery + (distance * kilometre) + orderAmount;

    let discount = 0;


    if (orderAmount >= 50000){
        discount = discount * 0.2

  
}
  const finalDeliveryFee = totalDelivery - discount
  return finalDeliveryFee


}

console.log(deliveryFee (20, 15000));
console.log(deliveryFee(5, 20000))


/*   
    ASSIGNMENT 3 -- Thursday 26th Nov

 Write an arrow function called calculateBonus that accepts three parameters:
 - name — employee's name.
 - salary — employee's monthly salary.
 - performance — employee's performance rating, with a default value of "average".

 Business rules:
 Performance	    Bonus
 Excellent	    20% of salary
 Good	            10% of salary
 Average	        5% of salary
 Poor	            0%

 The function should return an object containing the employee's name, salary, bonus and total salary. For an invalid performance rating, return "Invalid performance rating".

 Test cases:
 console.log(calculateBonus("Emeka", 200000, "excellent"));
 console.log(calculateBonus("Amaka", 150000));
 console.log(calculateBonus("Chidi", 300000, "poor"));
 console.log(calculateBonus("Obinna", 100000, "unknown"));

  Expected output:
 {
     name: "Emeka",
     salary: 200000,
     bonus: 40000,
     totalSalary: 240000
 }

 {
     name: "Amaka",
     salary: 150000,
     bonus: 7500,
     totalSalary: 157500
 }

 {
     name: "Chidi",
     salary: 300000,
     bonus: 0,
     totalSalary: 300000
 }

 "Invalid performance rating"

*/



const calculateBonus = (name, salary, performance) => {
    const bonus = salary * 0.5
    let totalSalary = salary + bonus;
    performance = bonus * 0
    grade =""
    

    if(totalSalary >= 50000){
        grade = "Exellent"
    }else if (totalSalary >= 20000){
        grade = "Average"
    }else {
        grade = "Good"
    }

    
    return{
        name,
        salary,
        bonus,
        totalSalary,
        grade,
    
    }
    
}

console.log(calculateBonus("Godwin", 40000, ));
console.log(calculateBonus("Ogechi", 15000, ));
console.log(calculateBonus("Peter", 1500, ));




const calculateDelivery = (customerName, orderAmount, deliveryType) =>{
    const deliveryFee = orderAmount * 0.1;
    finalAmount = orderAmount + deliveryFee 
    deliveryType = ""

    return{
        customerName,
        orderAmount,
        deliveryType,
    }
}

console.log(calculateDelivery("John", 50000));



// const customer = {
//   id: 101,
//   name: "Chidi",
//   address: {
//     city: "Enugu",
//     street: "Ogui Road"
//   }
// };

// console.log(customer);

// const updatedCustomer = {...customer, name:"Amaka", ...customer.address }
// updatedCustomer.address.city= "Abuja"


// console.log(updatedCustomer);

// array and object method 



const students = [
    { "id": 1, "name": "Ada", "age": 16, "subject": "Math", "score": 92, "enrolled": true },
    { "id": 2, "name": "Chidi", "age": 17, "subject": "Physics", "score": 88, "enrolled": false },
    { "id": 3, "name": "Amaka", "age": 16, "subject": "Biology", "score": 95, "enrolled": true },
    { "id": 4, "name": "Tunde", "age": 15, "subject": "Chemistry", "score": 81, "enrolled": false },
    { "id": 5, "name": "Zainab", "age": 17, "subject": "English", "score": 90, "enrolled": true },
];

//Extract all students score
//map() uses the callback's return value as the new element in the resulting array.
//const studentScore = students.map(score => score.score)

const studentScore = students.map(score => score["score"])
console.log(studentScore)

//Select student who have enrolled
//filter() uses the callback's return value to determine whether to retain the original element.
const enrolledStudent = students.filter(enroll => enroll["enrolled"] === true)
console.log(enrolledStudent)

//Calculate the score of all students
//Think of reduce() as a method for building an accumulated result, not merely calculating a sum.
//Without an initial value, reduce() uses the first array element as the initial accumulator and begins iteration from the second element.
const totalScore = students.reduce((acc, score) => acc + score.score, 0)
console.log(totalScore)

//filter() decides which elements to keep, while map() decides what each element becomes.



// Assignment 4 - Hands-On Coding
const products = [
    { name: "Laptop", price: 250000, inStock: true },
    { name: "Mouse", price: 5000, inStock: false },
    { name: "Keyboard", price: 15000, inStock: true },
    { name: "Monitor", price: 120000, inStock: true },
    { name: "Headset", price: 20000, inStock: false }
];

// Requirements:
// 1. Use filter() to retrieve all products that are in stock.
// 2. Use map() to extract the names of the available products.
// 3. Use reduce() to calculate the total price of the available products.
// 4. Use map() to create a new array of all products with their prices reduced by 10%, without modifying the original product objects.




// Expected outputs
// Available product names:
// ["Laptop", "Keyboard", "Monitor"]

// Total price:
// 385000

// Discounted products:
// [
//     { name: "Laptop", price: 225000, inStock: true },
//     { name: "Mouse", price: 4500, inStock: false },
//     { name: "Keyboard", price: 13500, inStock: true },
//     { name: "Monitor", price: 108000, inStock: true },
//     { name: "Headset", price: 18000, inStock: false }
// ]

// Constraints
// - Use arrow functions for all callbacks.
// - Do not use for or while loops.
// - Do not mutate the original array or its objects.
// - Provide an appropriate initial accumulator value for reduce().



const age = [1, 5, 12, 17, 20, 25, 30];
 // Write a function that return all even age
 // Write a function that raise each age by the power of 2
 // Write an explicit arrow function that sum all the age and return the total


 const age1 = age.filter( age => age % 2 === 0);
 
 const age2 = age.map(age => age ** 2 );

 const age3 = age.reduce((acc, age ) => acc + age , 0);

 // implicit arrow funtion
 const age4 = age.reduce((acc, age ) => {
    return (
        acc + age
    ) 
    
 }, 0) 


console.log(age1);
console.log(age2);
console.log(age3);
console.log(age4);






