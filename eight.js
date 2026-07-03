// Problem Mobile Unlock System
let pin = Number(prompt("Enter your PIN"));

if (pin === 1234 || pin === 4321) {
  console.log("Phone Unlocked");
} else {
  console.log("Wrong PIN");
}
