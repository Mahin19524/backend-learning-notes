// Section 1: CODEBASE READING & TRACING (20 Points)

// Explaination of how the code works and flows:
// First of all, we have a variable called rawUserTier and we pass a string here. eg. 2_PremiumUser
// Secondly, this string gets parsed into an integer with parseInt() and is saved in the var userTier. eg. 2
// Thirdly we have a variable called routingPriority, which will be updated depending on switch cases
// Switch flow:
//  The switch is applied to var userTier
//  In the first case it checks whether the userTier = 1, if then routingPriority is flows
//  Or, it will check whether userTier = 2, if then routingPriority is MEDIUM
//  Or, it will check whether userTier = 3, if then routingPriority is HIGH
//  And if all fails, then default will be STANDARD
//  Note: the script misses break statement in the 2nd case, and so if the 2nd case is true then the third case code will be auto executed which is a critical bug.
//  Then the code console logs (prints) the routingPriority

// const rawUserTier = "  2_PremiumUser  ";
// const userTier = parseInt(rawUserTier, 10);
// let routingPriority = "";

// switch (userTier) {
//     case 1:
//         routingPriority = "LOW";
//         break;
//     case 2:
//       routingPriority = "MEDIUM"; //🐜 Bug found : no break statement after case
//       // This will make the var first get MEDIUM and then updated to HIGH because of the flow flaw
//       // as no break statement was used.
//       // break;
//     case 3:
//         routingPriority = "HIGH";
//         break;
//     default:
//         routingPriority = "STANDARD";
// }

// print(routingPriority); // Exact output: HIGH


// Re-writing based on professional crituque:


// First improvement: rawUserTier shouldn't include strings, as if it was written as PremiumUser_2, then the script would return STANDARD though the user is premium. The APi could change its formate, so using parseInt() with string would be unsettling if we can't gurantee the API will never change its output formate
// But the problem is that atleast one have to parse the raw API output. So I have decided to place an additional isNaN check and report the monitoring team to check API formate or change parsing

import print from "./print_statement.js";

// Declaring variables.
const rawUserTier = "PremiumUser_2";
const userTier = parseInt(rawUserTier);
let routingPriority = "";

// Faced a problem: tried doing case NaN, but you forgot to mention that js treats case with === and NaN===NaN is false always. So used conditionals instead.

// Compound conditionals starts here.
if (isNaN(userTier)) {
  routingPriority = `Sorry, API formate is broken. returned: \"${rawUserTier}\". Please check the issue immediately.`;
}

else {
  switch (userTier) {
    case 1:
      routingPriority = "LOW"; // Second Improvement: used break to make sure free-fall doesn't happen.
      break;
    case 2:
      routingPriority = "MEDIUM";
      break;
    case 3:
      routingPriority = "HIGH";
      break;
    default:
      routingPriority = "STANDARD";
  }
}

print(routingPriority);


// Time took: 40 Minutes
