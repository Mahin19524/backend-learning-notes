THE MID-STAGE ARCHITECTURAL FOUNDATIONS EVALUATION
Total Points: 100

Passing Criteria: Clean execution, defensive structure, and clear tracing explanation.

Allowed Resources: You can use your terminal/Node.js setup to verify execution and the official Node.js documentation if needed.

Strict Directives: Do not use loops or functions. Write raw scripts, logic blocks, or conceptual text based on what we have covered. Use your custom print module.

SECTION 1: CODEBASE READING & TRACING (20 Points)
An engineer from an external team left behind this configuration script for a payment processing routing gateway. Look at the code carefully:

JavaScript
import print from "./print_statement.js";

const rawUserTier = "  2_PremiumUser  ";
const userTier = parseInt(rawUserTier, 10);
let routingPriority = "";

switch (userTier) {
    case 1:
        routingPriority = "LOW";
        break;
    case 2:
        routingPriority = "MEDIUM";
    case 3:
        routingPriority = "HIGH";
        break;
    default:
        routingPriority = "STANDARD";
}

print(routingPriority);
Your Task:
Trace the Engine Execution Sequence: Write out a step-by-step structural explanation of how the JavaScript engine reads this file from top to bottom. Mention what happens to rawUserTier during parsing and how the engine navigates the switch block.

Predict the Exact Output: What string will actually print to the terminal, and why?

The Professional Critique: Is this code written like a production-grade script or an inexperienced developer's script? Identify any logic traps or missing code components, and rewrite the fixed version of this switch block.

SECTION 2: DEFENSIVE PROGRAM DESIGN FROM SCRATCH (30 Points)
The Scenario:
You are building an access validation script for a secure backend development sandbox engine. The terminal payload receives three outside variables:

userRole (String) — Expected to be "engineer" or "admin".

apiKey (String) — A secret authentication token string.

systemStatus (String) — Can be "STABLE", "MAINTENANCE", or "DEGRADED".

Architectural Requirements & Business Logic Rules:
Sanitization: The userRole and apiKey fields might come from messy inputs containing accidental exterior spaces. They must be cleaned before processing.

Access Security Gates: * A user is granted system access only if their cleaned role is exactly "engineer" or "admin".

AND their cleaned apiKey cannot be empty (its length must be greater than 0).

AND the systemStatus is NOT "MAINTENANCE".

Production Outcome Variable: Store the final result (true or false) in a variable declared with the appropriate keyword named hasAccess.

Defensive Structural Routing: Use a clean, professional if / else if / else architecture to inspect the state.

If access is granted, print "ACCESS_GRANTED".

If access is denied due to an active "MAINTENANCE" state, print "ACCESS_DENIED_SYSTEM_MAINTENANCE".

If access is denied because of bad credentials or role mismatch, print "ACCESS_DENIED_INVALID_CREDENTIALS".

The Professional Safety Net: Handle the situation where systemStatus arrives as an entirely corrupted or unexpected string payload (like "CRASHED" or an empty string ""). In that specific anomaly, do not grant access; print "CRITICAL_SYSTEM_ERROR: UNKNOWN_STATUS_PAYLOAD".

Write this script from scratch using precise variable naming definitions at the top so it can be manually tested.

SECTION 3: SYSTEM LOGIC DEBUGGING CHALLENGE (20 Points)
A junior developer deployed a subscription calculation module that manages pricing tiers based on a customer's total historical loyalty points. The business rules are:

Points above 500 get a 20% discount (0.20).

Points above 1000 get a 50% discount (0.50).

Anyone else gets a 0% discount (0.0).

Here is the developer's broken logic script:

JavaScript
import print from "./print_statement.js";

const baseSubscriptionPrice = 100;
const userLoyaltyPoints = 1200;
let appliedDiscount = 0.0;

if (userLoyaltyPoints > 500) {
    appliedDiscount = 0.20;
} else if (userLoyaltyPoints > 1000) {
    appliedDiscount = 0.50;
}

const finalInvoicePrice = baseSubscriptionPrice - (baseSubscriptionPrice * appliedDiscount);
print(finalInvoicePrice); // Current Terminal Output: 80
Your Task:
Diagnose the Malfunction: Explain exactly why the output evaluates to 80 instead of the correct value for a user holding 1200 points. What engine behavior rule did the developer violate here?

Repair the Structure: Rewrite the conditional block so it runs with absolute architectural precision according to the business constraints.

SECTION 4: THE PROFESSIONAL KNOWLEDGE GAP CHALLENGE (30 Points)
This challenge purposefully introduces a minor gap between your current knowledge and a common production development scenario. You must resolve this gap using your mental problem-solving abilities or by quickly checking how a specific built-in tool handles text processing.

The Context:
In backend architectures, when generating unique resource URLs or matching user identification slugs (like searching for a profile username), letters are treated with strict binary identification. For example, to the computer, "mahin" and "Mahin" are completely different strings because lowercase "m" and uppercase "M" have different structural byte values.

JavaScript
print("mahin" === "Mahin"); // Output: false
If a user registers as "Mahin", but logs in typing "mahin", an unprofessional application will reject them with a "User Not Found" error.

The Challenge:
You are given two external payload variables representing account credentials input into a terminal prompt setup:

JavaScript
const registeredUsername = "Mahin_Ahmed";
const loggingInUsername = "  mahin_ahmed  "; 
Write a small script from scratch that handles this validation perfectly using a single-line Ternary Operator.

Strict Constraints:
You must clean the dead spacing inside loggingInUsername.

You must use a built-in string command method to automatically neutralize the casing differences between both strings, transforming them into a uniform format before comparing them. (Hint: Look up how JavaScript strings handle changing letter case dynamically via native methods like .toLowerCase() or .toUpperCase()).

If the usernames match uniformly after cleaning, assign the text "AUTHENTICATION_SUCCESS" to a constant named loginStatusReport. Otherwise, assign "AUTHENTICATION_FAILURE".

Take your time. Approach this sequentially. Focus on writing code that fails safely, logs variables explicitly, and reads beautifully. When you are ready, paste your complete solutions and tracing explanations below.
