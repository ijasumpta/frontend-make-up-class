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

const addNumbers = (numbers) => {

  let total = 0;

  for(let i = 0; i < numbers.length; i++){
    total = total + numbers[i]
  }
  return total
}
console.log(addNumbers([10, 13, 16, 18]))

