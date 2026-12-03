const prices = [1000, 2000, 3000, 5000];

 const discountedPrice = prices.map(price => price * 0.1)

 console.log(discountedPrice)


const price =(prices) =>{
    const result = prices * 0.1  
     return result;
}

console.log(price(1000));





