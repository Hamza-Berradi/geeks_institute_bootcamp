// ===== Exercise 1

const person1 = {
  fullName: "Ahmed",
  mass: 80,
  height: 1.8,
  calcBMI: function () {
    return this.mass / (this.height * this.height);
  },
};

const person2 = {
  fullName: "Sara",
  mass: 68,
  height: 1.65,
  calcBMI: function () {
    return this.mass / (this.height * this.height);
  },
};

function compareBMI(p1, p2) {
  const bmi1 = p1.calcBMI();
  const bmi2 = p2.calcBMI();

  if (bmi1 > bmi2) {
    console.log(p1.fullName + " has the largest BMI: " + bmi1.toFixed(2));
  } else if (bmi2 > bmi1) {
    console.log(p2.fullName + " has the largest BMI: " + bmi2.toFixed(2));
  } else {
    console.log("Both have the same BMI: " + bmi1.toFixed(2));
  }
}

compareBMI(person1, person2);


// ===== Exercise 2

function calculateAvg(gradesList) {
  let sum = 0;

  for (let i = 0; i < gradesList.length; i++) {
    sum += gradesList[i];
  }

  return sum / gradesList.length;
}

function checkPass(avg) {
  if (avg >= 65) {
    console.log("Average: " + avg.toFixed(2) + " -> Passed");
  } else {
    console.log("Average: " + avg.toFixed(2) + " -> Failed, repeat the course");
  }
}

function findAvg(gradesList) {
  const avg = calculateAvg(gradesList);
  checkPass(avg);
}

findAvg([70, 80, 60, 90]);
