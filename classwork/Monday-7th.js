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

const discountedProducts = products.map(product => ({
    ...product,
    price: product.price * 0.9
}));

console.log(discountedProducts)

<<<<<<< HEAD


const product = {
    name: "Corrola",
    price: 250000,
    inStock: true
};
// Create a new object and update the price to 300,000

=======
>>>>>>> a2eaed9781f5a915c00ed09bbb1094813eca6a52
