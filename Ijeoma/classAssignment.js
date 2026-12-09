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


const newProduct = products.filter( product => product ["availableProduct"] === true);
console.log(newProduct);


const productName = newProduct.map( name => name ["name"]  )

console.log(productName);


const discountedPrice = newProduct.map(product => {

  return{
     ...product, 
     price: product.price  = [product.price] * 0.1


};
}  );

console.log(discountedPrice);


const totalPrice = newProduct.reduce((acc , price) => acc + price.price, 0) 
console.log(totalPrice);







// const discountedPrice = products.map(price => price ["price"] * 0.1 );
// console.log(discountedPrice);

// const discountedPrice2 = products.map(product => {
//   return{
//     ...product, 
//     price: product.price - (product.price * 0.1)


//   }

// })
// console.log(discountedPrice2);



// const discountedPrice2 = p


// let newProducts = products.map( price => {
//   return{
//     ...products, 
//     price: products.price * 0.9
//   }
// })
// console.log(newProducts);





// const discountedProduct =products.map(product => 
// ({
//     ...product, 
//     price: product.price * 0.9
    
// })
// )

// console.log(discountedProduct);


// const product = {
//     name: "Corrola",
//     price: 250000,
//     inStock: true
// };
// // Create a new object and update the price to 300,000

// const updatedProduct = {
//     ...product, 
//     price: 300000,
// }
// // console.log(updatedProduct);