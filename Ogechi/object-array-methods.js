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
const numbers = [2, 4, 5, 11, 14, 15]

const result1 = numbers.map(number => number *2);
console.log(result1);

const result2 = numbers.filter(number => number % 2 === 0);
console.log(result2);


