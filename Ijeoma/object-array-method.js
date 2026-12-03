const prices = [1000, 2000, 3000, 5000];

 const discountedPrice = prices.map(price => price * 0.1)

 console.log(discountedPrice)


const price =(prices) =>{
    const result = prices * 0.1  
     return result;
}

console.log(price(1000));





const students = [
  { name: "Ogechi", score: 75 },
  { name: "MaryJone", score: 45 },
  { name: "Ifeoma", score: 90 },
  { name: "Sarah", score: 35 },
  { name: "Peter", score: 80 }
];

// Tasks:
// 1. Return students who scored 50 or above.
// 2. Return an array containing only the students' names.
// 3. Calculate the average score of all students.

const studentAvg = students.reduce((acc, currentValue) => {
    const total = acc + currentValue
    const avg = total / students.score
})
