// Problem Voting Eligibity Checker

let age = Number(prompt("Enter your age"));
let cnic = String(prompt("Do you have a CNIC? (yes/no)")).toLowerCase();

if (age >= 18 && cnic === "yes") {
  console.log("You Can Vote");
} else {
  console.log("You Cannot Vote");
}
