// Exercise 4
const students = [
    { name: "Ada", score: 85, subjects: ["Math", "English"] },
    { name: "John", score: 42, subjects: ["Math", "Physics"] },
    { name: "Grace", score: 92, subjects: ["English", "Biology"] },
    { name: "Peter", score: 55, subjects: ["Math", "Biology"] },
    { name: "Mary", score: 38, subjects: ["Physics", "English"] }
];
students[0].subjects[1] = "Science";
console.log(students);

/*
Your tasks
1. Retrieve students who scored at least 50.
2. Create an array containing only the names of those students.
3. Calculate the average score of all students who passed.
4. Create a new array where every student has a status property:
   - "Passed" if their score is at least 50.
   - "Failed" otherwise.
*/
// 1.
const studentScore = students.filter(person => person.score >= 50);
console.log(studentScore);

// 2.
const studentName = studentScore.map(student => student.name);
console.log(studentName);
console.log(typeof(studentName));

// 3.
const passedStudents = studentScore.reduce((acc, mark) => acc + mark.score, 0);
console.log(passedStudents);
1
const averageScore = passedStudents / studentName.length;
console.log(averageScore);

// 4.
const newStudentArray = students.map( student => ({   
     ...student,
    status: student.score >= 50 ? "passed" : "failed"
})
)
console.log(newStudentArray);


