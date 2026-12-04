// const prices = [1000, 2000, 3000, 5000, 25000, 160000, 240000];

// //const discountedPrice = prices.map(price => price * 0.1)

// //console.log(discountedPrice)


// //map() uses the callback's return value as the new element in the resulting array.
// //Map: apply a 10% discount or more to every price
// const discountedPrice = prices.map(price => price * 0.1)
// console.log(prices)
// console.log(discountedPrice)


// //Filter: select affordable price
// const affordablePrice = prices.filter(price => price <= 5000);
// console.log(affordablePrice)

// console.log()
// console.log()
// console.log()
// console.log()
// console.log()
// console.log()
// console.log()
// console.log()
// console.log()
// console.log()
// //reduce: Calculate the total price

// const startIndex = 3;
// const totalPrice = prices.reduce((accumulator, currentValue, currentIndex) => {
//     if (currentIndex < startIndex) {return accumulator};
//     console.log(accumulator)
//     return accumulator + currentValue;
// }, 0);
// console.log(totalPrice)


// // let total = 0;
// // for (let index = 0; index < prices.length; index++){
// //     total += prices[index]
// // }

// //console.log(total)


// const students = [
//     { "id": 1, "name": "Ada", "age": 16, "subject": "Math", "score": 92, "enrolled": true },
//     { "id": 2, "name": "Chidi", "age": 17, "subject": "Physics", "score": 88, "enrolled": false },
//     { "id": 3, "name": "Amaka", "age": 16, "subject": "Biology", "score": 95, "enrolled": true },
//     { "id": 4, "name": "Tunde", "age": 15, "subject": "Chemistry", "score": 81, "enrolled": false },
//     { "id": 5, "name": "Zainab", "age": 17, "subject": "English", "score": 90, "enrolled": true },
// ];

// //Extract all students score
// //map() uses the callback's return value as the new element in the resulting array.
// //const studentScore = students.map(score => score.score)

// const studentScore = students.map(score => score["score"])
// console.log(studentScore)

// //Select student who have enrolled
// //filter() uses the callback's return value to determine whether to retain the original element.
// const enrolledStudent = students.filter(enroll => enroll["enrolled"] === true)
// console.log(enrolledStudent)

// //Calculate the score of all students
// //Think of reduce() as a method for building an accumulated result, not merely calculating a sum.
// //Without an initial value, reduce() uses the first array element as the initial accumulator and begins iteration from the second element.
// const totalScore = students.reduce((acc, score) => acc + score.score, 0)
// console.log(totalScore)

// //filter() decides which elements to keep, while map() decides what each element becomes.



// Assignment 1 - Hands-On Coding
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


const newArray = products.map(products => ({
    ...products => products ["price"]  * 0.1 , 

} ) )

console.log(newArray);

const  stockedProduct = products.filter(stock => stock ["inStock"] === true);
console.log(stockedProduct);

const availableProduct = stockedProduct.map( product => product["name"] )
console.log(availableProduct);

const totalPrice = stockedProduct.reduce((acc, price) => acc + price.price , 0) 
console.log(totalPrice);

console.log()
console.log()
console.log()
console.log()
console.log()
console.log()
console.log()
console.log()
console.log()


// // Expected outputs
// // Available product names:
// // ["Laptop", "Keyboard", "Monitor"]

// // Total price:
// // 385000

// // Discounted products:
// // [
// //     { name: "Laptop", price: 225000, inStock: true },
// //     { name: "Mouse", price: 4500, inStock: false },
// //     { name: "Keyboard", price: 13500, inStock: true },
// //     { name: "Monitor", price: 108000, inStock: true },
// //     { name: "Headset", price: 18000, inStock: false }
// // ]

// // Constraints
// // - Use arrow functions for all callbacks.
// // - Do not use for or while loops.
// // - Do not mutate the original array or its objects.
// // - Provide an appropriate initial accumulator value for reduce().


// // console.log()
// // console.log()
// // console.log()
// // console.log()
// const result1
// console.log()
// console.log()
// console.log()
// console.log()

// // const numbers = [2, 4, 5, 11, 14, 15];
// // const result1 = numbers.map(num => num * 2);

// // const result2 = numbers.filter(num => num % 2 === 0);

// // const result3 = numbers.reduce((acc, currentValue) => acc + currentValue, 0);

// // const result4 = numbers.filter(num => num > 5);

// // console.log(result1)
// // console.log(result2)
// // console.log(result3)
// // console.log(result4)



<<<<<<< HEAD
=======
// const result1 =  numbers.map(number => number * 2)
// console.log(result1);

>>>>>>> 8705320562ed4b897cf0db04fd737bae5f0eb50c
// const result1 =  numbers.map(number => number * 2)
// console.log(result1);

// // const result1 =  numbers.map(number => number * 2)
// // console.log(result1);

// // const result2 = numbers.filter(number => number % 2 === 0);
// // console.log(result2);

// // const result3 = numbers.reduce((acc, number) => acc + number, 0);
// // console.log(result3);
// const result3 = numbers.reduce((acc, number) => acc + number, 0);
// console.log(result3);



