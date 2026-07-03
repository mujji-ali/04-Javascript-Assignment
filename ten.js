// Problem Admin Access Verification 
let userName = String(prompt("Enter your username"));
let password = Number(prompt("Enter your password"));
let age = Number(prompt("Enter your age"));

if (userName === "admin" && password === 12345 && age >= 18) {
  console.log("Welcome Admin");
} else {
  console.log("Access Denied");
}
