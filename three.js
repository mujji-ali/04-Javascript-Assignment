// Problem College Admission System

let age = Number(prompt("Enter your age"));
let percentage = Number(prompt("Enter last qualification percentage"));

if (age >= 18 && percentage >= 60) {
  console.log("Admission Granted");
} else {
  console.log("Admission Rejected");
}
