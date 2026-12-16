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

// Solution
// const product = {
//     name: "Laptop",
//     price: 250000,
//     inStock: true
// };

const myProducts = [
  { name: "standing fan", price: 50000, availableProduct: true },
  { name: "Generator", price: 680000, availableProduct: false },
  { name: "Chairs", price: 450000, availableProduct: true },
  { name: "PAS Speaker", price: 290000, availableProduct: true },
  { name: "Lighting system", price: 25000, availableProduct: false }
];

// Tasks:
// 1. Return only products that are in stock.
// 2. Apply a 10% discount to all available products while retaining their other properties.
// 3. Calculate the total price of the available products after applying the discount.
// 4. Return the names of products that are in stock and cost more than ₦100,000 before the discount.

// Assignment 3
//1. Write a function that add two numbers 
//2. Write a function that calculate total of a given array of number. const numbers= [10, 13, 16, 18]
//3. Write a function that takes two numbers and subract it
//4. Write a function that add three numbers and return the value using the return keyword
//5. Write a function that multiply two numbers and print the result. Hint: console.log should be inside the function body
//6. Write a function that divide two numbers



// Exercise 1: Student Management System
// Concepts: Array indexing, object properties, adding properties, updating values.

// You are given an array of student objects:

const students = [
    { id: 1, name: "Ada", age: 22, score: 75 },
    //{ id: 2, name: "John", age: 24, score: 82 },
    { id: 3, name: "Mary", age: 21, score: 68 }
];

// Your tasks:
// 1. Access and print John's name.
// 2. Access and print Mary's score.
// 3. Update Ada's score from 75 to 90.
// 4. Add a new property called department to John and set it to "Computer Science".
// 5. Add a new student to the array:
//{ id: 4, name: "David", age: 23, score: 88 }
// 6. Increase Mary's age by 1.
// 7. Print the updated students array.
const John_name = students[1].name
console.log(John_name)

// Exercise 2: E-commerce Product Management
// Concepts: Nested objects, nested property access, updating nested properties, adding properties.

// You are building a simple product management system.

const product = {
    id: 101,
    name: "Laptop",
    price: 450000,
    details: {
        brand: "HP",
        specifications: {
            RAM: "8GB",
            storage: "256GB SSD",
            processor: "Intel Core i5"
        }
    },
    inventory: {
        quantity: 15,
        warehouse: "Lagos"
    }
};

console.log(product?.name)
// Your tasks:
// 1. Access and print the product's brand.
// 2. Access and print its processor.
// 3. Update the RAM from "8GB" to "16GB".
// 4. Update the warehouse from "Lagos" to "Abuja".
// 5. Add a new property called color inside details and set it to "Silver".
// 6. Add a new property called warranty inside details with the value "2 years".
// 7. Increase the inventory quantity by 10.
// 8. Add a new nested object called discount with these properties:
// {
//     percentage: 10,
//     active: true
// }

// 9. Print the updated product object.