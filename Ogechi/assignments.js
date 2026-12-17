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
// { id: 4, name: "David", age: 23, score: 88 }
// 6. Increase Mary's age by 1.
// 7. Print the updated students array.

// Solution
// 1. 
// const studentName = students[1].name;
// console.log(studentName);

// 1
students[1].name;

// 2.
// const studentScore = students[2].score
// console.log(studentScore);

students[2].score

// 3.
// const updatedScore = students[0].score = 90;
// console.log(updatedScore);

students[0].score = 90;

// 4.
// const updatedDepartment = {
//      ...students[1],
//      department:"Computer Science"
// }
// console.log(updatedDepartment);

// or

students[1].department = "Computer Science"

console.log(students[1]);

// 5.
// const newStudent = [
//     ...students,
//     {id:4, name: "David", age: 23, score: 88},
// ]
// console.log(newStudent);

students.push({id:4, name: "David", age: 23, score: 88});


// 6.
students[2].age = students[2].age + 1
console.log(students[2]);

// or

students[2].age + 1


// 7.
console.log(students);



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

// Solution


// 1. Access and print the product's brand.

// const productBrand = product.details.brand
// console.log(productBrand); 
// console.log(product.details.brand)


// // 2. Access and print its processor.
// const productProcessor = product.details.specifications.processor
// console.log(productProcessor);

// // 3. Update the RAM from "8GB" to "16GB".
// product.details.specifications.RAM = "16GB"
// console.log(product);

// 4. Update the warehouse from "Lagos" to "Abuja".
const newWarehouse = product.inventory.warehouse = "Abuja"
console.log(product);

// 5. Add a new property called color inside details and set it to "Silver".
const productColour = product.details.color = "Silver"
console.log(productColour);

// 6. Add a new property called warranty inside details with the value "2 years".
const productWarranty = product.details.warranty = "2 years"
console.log(productWarranty);

// 7. Increase the inventory quantity by 10.
const productInventory = product.inventory.quantity = product.inventory.quantity + 10
console.log(productInventory);

// 8. Add a new nested object called discount with these properties:
// {
//     percentage: 10,
//     active: true
// }

// const newObject = {
//     ...product,
//         discount : {
//         percentage : 10,
//         active : true
//     }
// };
// // console.log(newObject);
// or
product.discount =
   {
       percentage : 10,
       active : true
    }


// 9. Print the updated product object.


console.log(product);