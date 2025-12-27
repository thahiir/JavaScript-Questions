const students = [
  { name: "Amit", marks: 45 },
  { name: "Sara", marks: 72 },
  { name: "John", marks: 88 },
  { name: "Riya", marks: 60 }
];
let result= students.filter(student=>student.marks>60);
console.log(result);
