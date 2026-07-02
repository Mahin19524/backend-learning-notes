// Section 2: DEFENSIVE PROGRAM DESIGN FROM SCRATCH (30 Points)
import print from "./print_statement.js";

// Requirements:
//  Variables(external):
//    - userRole --> string, limit: "engineer" or "admin"
//    - apiKey --> string
//    - systemStatus --> string, limit: "STABLE", "MAINTENANCE", or "DEGRADED"

// Setting up variables
const raw_userRole = "";
const raw_apiKey = "";
const raw_systemStatus = "";

// cleaning out unexpected indentations
const userRole = raw_userRole.trim();
const apiKey = raw_apiKey.trim();
const systemStatus = raw_systemStatus.trim();

// Validation logic variables
const roleIsValid = userRole === 'engineer' || userRole === 'admin';
const credentialIsValid = apiKey === 'VALID_CREDENTIAL';
const systemStatusIsValid = systemStatus === 'STABLE' || systemStatus === 'MAINTENANCE' || systemStatus === 'DEGRADED';

// Validating if the role is granted access
// Older version: const hasAccess = ((roleIsValid) && (apiKey.length > 0) && (credentialIsValid) && (!(systemStatus === 'MAINTENANCE')));
const hasAccess = ((roleIsValid) && (credentialIsValid) && (!(systemStatus === 'MAINTENANCE')) && systemStatusIsValid); // Improvement: the question specified we need to check whether apiKey is emty or not, and then at last want to verify whether bad credential is provided , I interpreted bad credential as invalid apiKey as second credential means role is already mentioned to be tested, so only apiKey is left, so I am discarding the emty string logic here as the valid credential itself will verify whether the apiKey is valid not. Also is checking if systemStatus itself is valid or not, as it could have resulted in bug in the older version.


// defensive structural routing
if (hasAccess) {
  print('ACCESS_GRANTED');
}
else if (!hasAccess && !systemStatusIsValid && !credentialIsValid && !roleIsValid) {
  print(`Unexpected data: userRole = ${userRole}, apiKey = ${apiKey}, systemStatus = ${systemStatus}`); // Handling all invlaid crisis.
}
else if (!hasAccess && systemStatus === 'MAINTENANCE') {
  print('ACCESS_DENIED_SYSTEM_MAINTENANCE');
}
else if (!hasAccess && (!credentialIsValid || !roleIsValid)) {
  print("ACCESS_DENIED_INVALID_CREDENTIALS");
}
else if (!systemStatusIsValid) {
  print("CRITICAL_SYSTEM_ERROR: UNKNOWN_STATUS_PAYLOAD")
}
else {
  print(`Uncaught issue: hasAccess = ${hasAccess}, userRole = ${userRole}, apiKey = ${apiKey}, systemStatus = ${systemStatus}`);
}

// Time took: 1 hour
