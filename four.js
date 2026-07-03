//Problem Shopping Delivery Checker
let bill = Number(prompt("Enter your bill amount"));
let isPremium = String(
  prompt("Are you a Premium Member (yes/no)"),
).toLowerCase();

if (bill >= 5000 || isPremium === "yes") {
  console.log("Free Delivery");
} else {
  console.log("Delivery Charges: 250");
}
