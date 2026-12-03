// const calculateBonus = (name, salary, performance) => {
//     let bonus = 0
    
//     if(performance ==="excellent"){
//         bonus = salary * 0.2;
//     }else if (performance === "good") {
//         bonus = salary * 0.1;
//     }else if (performance === "average") {
//         bonus = salary * 0.05;
//     }else if (performance === "poor") {
//         bonus = 0
//     } else {
//         "Invalid performance rating"
//     }
//     const totalSalary = salary + bonus;
//     return ({
//          name,
//          salary,
//          bonus,
//          totalSalary,
//     })
// }

// console.log(calculateBonus("Emeka", 200000, "excellent"));
// console.log(calculateBonus("Amaka", 150000));
// console.log(calculateBonus("Chidi", 300000, "poor"));
// console.log(calculateBonus("Obinna", 100000, "unknown"));


// Class exercise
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

const studentScore = students.filter(student => student.score >= 50);
const studentName = students.map(student => student.name);
const studentTotalScore = students.reduce((acc, score) => acc + score.score, 0);
const studentAverageScore = studentTotalScore / students.length


console.log(studentScore);
console.log(studentName);
console.log(studentTotalScore);
console.log(studentAverageScore);