const students = [
  "Alice",
  "Bob",
  "Charlie",
  "David",
  "Eve",
  "Frank",
  "Grace",
  "Hannah",
  "Ivy",
  "Jack",
  "Karen",
  "Leo",
  "Mia",
  "Nathan",
  "Olivia",
];

function generateStudentScores(studentList) {
  return studentList.map((studentName) => {
    const score = Math.floor(Math.random() * 101);

    return {
      name: studentName,
      score: score,
    };
  });
}

const studentsNew = generateStudentScores(students);

console.log(studentsNew);