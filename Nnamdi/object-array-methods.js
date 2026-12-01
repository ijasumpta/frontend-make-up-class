const prices = [1000, 2000, 3000, 5000, 25000, 160000, 240000];

//const discountedPrice = prices.map(price => price * 0.1)

//console.log(discountedPrice)



//Map: apply a 10% discount to every price
const discountedPrice = prices.map(price => price * 0.1)
console.log(prices)
console.log(discountedPrice)

//Filter: select affordable price
const affordablePrice = prices.filter(price => price <= 5000);
console.log(affordablePrice)

//reduce: Calculate the total price

const startIndex = 2;
const totalPrice = prices.reduce((accumulator, currentValue, currentIndex) => {
    if (currentIndex < startIndex) {return accumulator};
    console.log(accumulator)
    return accumulator + currentValue;
}, 0);
console.log(totalPrice)


// let total = 0;
// for (let index = 0; index < prices.length; index++){
//     total += prices[index]
// }

//console.log(total)


const students = [
    { "id": 1, "name": "Ada", "age": 16, "subject": "Math", "score": 92, "enrolled": true },
    { "id": 2, "name": "Chidi", "age": 17, "subject": "Physics", "score": 88, "enrolled": false },
    { "id": 3, "name": "Amaka", "age": 16, "subject": "Biology", "score": 95, "enrolled": true },
    { "id": 4, "name": "Tunde", "age": 15, "subject": "Chemistry", "score": 81, "enrolled": false },
    { "id": 5, "name": "Zainab", "age": 17, "subject": "English", "score": 90, "enrolled": true },
];

//Extract all students score
//const studentScore = students.map(score => score.score)
const studentScore = students.map(score => score["score"])
console.log(studentScore)

//Select student who have enrolled
const enrolledStudent = students.filter(enroll => enroll["enrolled"] === true)
console.log(enrolledStudent)

//Calculate the score of all students
const totalScore = students.reduce((acc, score) => acc + score.score, 0)
console.log(totalScore)
