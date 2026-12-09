const products = [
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


 //1
 function add  (a, b)  {
  return a + b
}

//2
const numbers= [10, 13, 16, 18]

const totalNumber = numbers.reduce((acc, num)  => acc + num, 0);

//3
const subtract = (x, y) => {return x - y}


//4
function addition  (a, b, c)  {
  return a + b + c
}


//5
function multiply  (a, b, )  {
  console.log(a * b)
}

multiply( 100, 2)

//6
const division = (x, y) => {return x / y}


console.log(add(5,5));
console.log(totalNumber);
console.log(subtract(20,5));
console.log(addition(5,5,10));
console.log(division(100, 2));
