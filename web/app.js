const students = [
  {
    id: "s001",
    name: "Alice",
    courses: ["CS101", "CS102", "MATH101", "MATH201"],
    grades: [95, 85, 90, 80],
  },
  {
    id: "s002",
    name: "Bob",
    courses: ["CS101", "MATH101", "CS102"],
    grades: [75, 65, 55],
  },
  {
    id: "s003",
    name: "Charlie",
    courses: ["CS101", "CS102", "CS201", "MATH101", "MATH201"],
    grades: [88, 92, 85, 78, 90],
  },
  {
    id: "s004",
    name: "Diana",
    courses: ["CS101", "MATH101"],
    grades: [50, 70],
  },
];
const prerequisites = {
  CS101: [],
  CS102: ["CS101"],
  CS201: ["CS101"],
  CS202: ["CS102"],
  CS301: ["CS102", "CS201"],
  CS302: ["CS102", "MATH201"],
  CS303: ["CS302", "MATH201"],
  MATH101: [],
  MATH201: ["MATH101"],
  WEB101: [],
};
function getStudent(id) {
  for (let student of students) {
    if (student.id === id) {
      return student;
    }
  }
  return null;
}

function calculateAverage(grades) {
  let sum = 0;
  if (grades.length === 0) {
    return 0;
  } else {
    for (let grade of grades) {
      if (grade < 0 || grade > 100) {
        throw new Error("Invalid grade: " + grade);
      } else {
        sum += grade;
      }
    }
  }
  return sum / grades.length;
}
function gradePoints(grade) {
  if (grade >= 90) {
    return 4.0;
  } else if (grade >= 80) {
    return 3.0;
  } else if (grade >= 70) {
    return 2.0;
  } else if (grade >= 60) {
    return 1.0;
  } else {
    return 0.0;
  }
}
function calculateGPA(grades) {
  let totalPoints = 0;
  for (let grade of grades) {
    totalPoints += gradePoints(grade);
  }
  return totalPoints / grades.length;
}
function showInformation() {
  const studentID = document.querySelector("#studentSelect").value;
  const student = getStudent(studentID);
  const information = document.querySelector("#studentInfo");

  if (!student) {
    information.textContent = "Student not found.";
    return;
  }
  information.textContent = " ";
  const nameLine = document.createElement("p");
  nameLine.textContent = "Name: " + student.name;
  information.appendChild(nameLine);

  const coursesLine = document.createElement("p");
  coursesLine.textContent = "Courses: " + student.courses.join(", ");
  information.appendChild(coursesLine);

  const gradesLine = document.createElement("p");
  gradesLine.textContent = "Grades: " + student.grades.join(", ");
  information.appendChild(gradesLine);

  const averageGrade = calculateAverage(student.grades);
  const averageLine = document.createElement("p");
  averageLine.textContent = "Average Grade: " + averageGrade.toFixed(2);
  information.appendChild(averageLine);

  const gpa = calculateGPA(student.grades);
  const gpaLine = document.createElement("p");
  gpaLine.textContent = "GPA: " + gpa.toFixed(3);
  information.appendChild(gpaLine);
}

function hasPassed(student, course) {
  const index = student.courses.indexOf(course);
  if (index === -1) {
    return false;
  }
  const grade = student.grades[index];
  return grade >= 60;
}
function checkEligibility(student, course) {
  if (hasPassed(student, course)) {
    return false;
  }
  const prereq = prerequisites[course];
  for (let pre of prereq) {
    if (!hasPassed(student, pre)) {
      return false;
    }
  }
  return true;
}
function displayEligibility(eligible, course, student) {
  const result = document.querySelector("#eligibilityResult");
  const resultLine = document.createElement("p");

  if (eligible) {
    resultLine.textContent =
      "The student is eligible to enroll in " + course + ".";
    resultLine.className = "success";
  } else {
    resultLine.textContent =
      "The student is NOT eligible to enroll in " + course + ".";
    const prereq = prerequisites[course];
    const missingPrereqs = [];
    for (let pre of prereq) {
      if (!hasPassed(student, pre)) {
        missingPrereqs.push(pre);
      }
    }
    if (missingPrereqs.length > 0) {
      const missingLine = document.createElement("p");
      missingLine.textContent =
        "Missing prerequisites: " + missingPrereqs.join(", ");
      resultLine.appendChild(missingLine);
    }
    resultLine.className = "error";
  }
  result.textContent = " ";
  result.appendChild(resultLine);
}

document
  .querySelector("#showStudent")
  .addEventListener("click", function (event) {
    event.preventDefault();
    showInformation();
  });

document
  .querySelector("#checkEligibility")
  .addEventListener("click", function (event) {
    const studentID = document.querySelector("#studentSelect").value;
    const course = document.querySelector("#courseSelect").value;
    const student = getStudent(studentID);
    if (!student) {
      alert("Student not found.");
      return;
    }
    event.preventDefault();
    const eligible = checkEligibility(student, course);
    displayEligibility(eligible, course, student);
  });
