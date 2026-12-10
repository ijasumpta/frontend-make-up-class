// // const prices = [1000, 2000, 3000, 5000];

// // const discountedPrice = prices.map(price => price * 0.1)

// // console.log(discountedPrice)


// // Example without .map()

// //  function discount(price) {

// //     const discountedPrice = price * 0.1

// //     console.log(discountedPrice)

// // }

// // discount(5000);


//  function discount(price) {

//     const discountedPrice = price * 0.1

//     return discountedPrice;
// }

// let result = discount(4000);


// // 
// function totalAmount(orderAmount) {
//     return orderAmount - result;
    
// }
//  console.log(totalAmount(120000));

// Class exercise
// const numbers = [2, 4, 5, 11, 14, 15]

// const result1 = numbers.map(number => number *2);
// console.log(result1);

// const result2 = numbers.filter(number => number % 2 === 0);
// console.log(result2);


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

// 1.
const productsinStock = products.filter(product => product.inStock === true );
console.log(productsinStock);

// 2.
const availableProducts = productsinStock.map(product => product.name);
console.log(availableProducts);

// 3.
const totalPrice = productsinStock.reduce((acc, price) => acc + price.price, 0);
console.log(totalPrice);

// 4.
// const reducedPrice = products.map(product => product.price - product.price * 0.1)
// console.log(reducedPrice);

const newArray = products.map(product => ({
    ...product,
    price : product.price * 0.9 
}));

console.log(newArray);

// Exercise 2
const items = [
  { name: "Phone", price: 1000 },
  { name: "Laptop", price: 2000 },
  { name: "Tablet", price: 500 }
];
/*
Create a new array where:

Every product keeps all its existing properties.
Add a new property called discounted.
discounted should be true if the price is greater than 1000, otherwise false.
*/

const newItems = items.map(item => ({
    ...item,
    discounted: item.price > 1000 ? true : false
    })
)
 console.log(newItems);

// Exercise 3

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

// Solution
// 1.
const productsInstock = myProducts.filter(myProduct => myProduct.availableProduct === true);
console.log(productsInstock);

// 2.
const discountedProducts = productsInstock.map(myProduct => ({
    ...myProduct,
    price: myProduct.price * 0.9
}))
console.log(discountedProducts);

// 3.
const totalProductPrice = discountedProducts.reduce((acc, price) => acc + price.price, 0 );
console.log(totalProductPrice);

// 4.
const newProducts = myProducts.filter(product => product.availableProduct === true && product.price > 100000 );
console.log(newProducts);

// or

const newProductsName = myProducts
.filter(product => product.availableProduct === true && product.price > 100000)
.map(product => product.name)
console.log(newProductsName);

// Assignment 3
//1. Write a function that add two numbers 
//2. Write a function that calculate total of a given array of number. 
const numbers= [10, 13, 16, 18]
//3. Write a function that takes two numbers and subract it.
//4. Write a function that add three numbers and return the value using the return keyword
//5. Write a function that multiply two numbers and print the result. Hint: console.log should be inside the function body
//6. Write a function that divide two numbers

// Solution
// 1. 
const addTwoNumbers = (x, y) => {
    return (x + y);
};
console.log(addTwoNumbers(10,13));

// or 
 const addTwoNumbers1 = (x, y) => x + y;
 console.log(addTwoNumbers1);

// 2.
 const totalNumber = numbers.reduce((acc, number) => acc + number, 0);
console.log(totalNumber);
// or

const totalNumber1 = (l, m, n, o) => l + m + n + o;
console.log(totalNumber1(10, 13, 16, 18));

// 3. 
const subtractTwoNumbers = (x, y) => {
    return (x - y);
};
console.log(subtractTwoNumbers(18,10));

// 4.
const addNumbers = (a, b, c) => {
    return (a + b + c);
};
console.log(addNumbers(10,13,16));

// or
function addNumbers1(numbers) {
    let total = 0 
    for(i = 0; i < numbers.length ; i++) {
        total += numbers[i]
    }
    return total
}

// 5.
const multiplyNumbers = (num1, num2) => {
    let result = num1 * num2;
    console.log(result);
};

// 6.
const divideTwoNumbers = (e, f) => {
    return (e/f);
};
console.log(divideTwoNumbers(15, 3));


// Exercise 4
const students = [
    { name: "Ada", score: 85, subjects: ["Math", "English"] },
    { name: "John", score: 42, subjects: ["Math", "Physics"] },
    { name: "Grace", score: 92, subjects: ["English", "Biology"] },
    { name: "Peter", score: 55, subjects: ["Math", "Biology"] },
    { name: "Mary", score: 38, subjects: ["Physics", "English"] }
];

/*
Your tasks
1. Retrieve students who scored at least 50.
2. Create an array containing only the names of those students.
3. Calculate the average score of all students who passed.
4. Create a new array where every student has a status property:
   - "Passed" if their score is at least 50.
   - "Failed" otherwise.
*/