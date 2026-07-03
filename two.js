// Problem 2 - Website Login

let userName = String(prompt("Enter username"));
let password = Number(prompt("Enter Password"));

if (userName === "admin" && password === 12345) {
  console.log("Login Successful");
} else {
  console.log("Invalid Username or Password");
}
