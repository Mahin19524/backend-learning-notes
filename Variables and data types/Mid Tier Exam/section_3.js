// SECTION 3: SYSTEM LOGIC DEBUGGING CHALLENGE (20 Points)
import print from "./print_statement.js";

const baseSubscriptionPrice = 100;
const userLoyaltyPoints = 1200;
let appliedDiscount = 0.0;

// Bug: current code is going from low to high range. So if a user have userLoyaltyPoints
// of 1200, technically he is ensuring the if statement too cause 1200 > 500. So in order to
// the junior dev violated if-else ladder rule cause if statement will stop after its own
// condition has been fullfilled.
// fix it, we have to check from high to low
// Old code:
// if (userLoyaltyPoints > 500) {
//     appliedDiscount = 0.20;
// } else if (userLoyaltyPoints > 1000) {
//     appliedDiscount = 0.50;
// }
// New code:

if (userLoyaltyPoints > 1000) {
  appliedDiscount = 0.5;
}
else if (userLoyaltyPoints > 500) {
  appliedDiscount = 0.20;
}
// else {
//   appliedDiscount = 0;
// } Skip it as if those 2 not works, the appliedDiscount will still be 0 already.

const finalInvoicePrice = baseSubscriptionPrice - (baseSubscriptionPrice * appliedDiscount);
print(finalInvoicePrice); // Current Terminal Output: 50

// Time took: 10 minutes
