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

console.log()
console.log()
console.log()
console.log()
console.log()
console.log()
console.log()


// Exercise 1: Student Management System
// Concepts: Array indexing, object properties, adding properties, updating values.

// You are given an array of student objects:

const students = [
    { id: 1, name: "Ada", age: 22, score: 75 },
    { id: 2, name: "John", age: 24, score: 82 },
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

//students[1] .name[1];
console.log(students [1].name);

console.log(students[2].score)

students[0].score = 90;
console.log(students);

students[1].department = "Computer Science";
console.log(students);

students.push({id:4 , name:"David", age:23, score: 88})
console.log(students);

students[2].age +=1
console.log(students);

console.log("This is the code output am looking for")
console.log(students[2])

console.log()
console.log()
console.log()
console.log()
console.log()
console.log()
console.log("this is the updated array");

console.log(students);



console.log()
console.log()
console.log()
console.log()
console.log()
console.log()
console.log()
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

console.log(product.details.brand);
console.log(product.details.specifications.processor);


console.log()
console.log()
console.log()
console.log()
console.log()


product.details.specifications.RAM = "16GB"
console.log(product);

product.inventory.warehouse = "Abuja"
console.log(product);


product.details.color = "Silver";
console.log(product);

product.details.warranty = "2 Years";
console.log(product);

product.inventory.quantity += 10;
console.log(product);

//product.push({dicount:{percentage: 10, active: "true"} });
//console.log(product);

// product.push({discount:{percentage: 10, active: "true"}});
// console.log(product);

product.discount = {percentage: 10, active: "true"};
console.log(product);


console.log()
console.log()
console.log()
console.log()
console.log()
console.log()

console.log(product);