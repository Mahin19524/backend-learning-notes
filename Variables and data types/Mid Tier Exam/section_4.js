// SECTION 4: THE PROFESSIONAL KNOWLEDGE GAP CHALLENGE (30 Points)
import print from "./print_statement.js";

// raw validation data
const raw_registeredUsername = "Mahin_Ahmed";
const raw_loggingInUsername = "   mahin_ahmed  ";

// triming out unwanted spaces
const trimed_registeredUsername = raw_registeredUsername.trim();
const trimed_loggingInUsername = raw_loggingInUsername.trim();

// converting everything to lowercase letter
// Read MDN docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase
const registeredUsername = trimed_registeredUsername.toLowerCase();
const loggingInUsername = trimed_loggingInUsername.toLowerCase();

// routing auth status
switch (registeredUsername) {
  case loggingInUsername:
    print('AUTHENTICATION_SUCCESS');
    break;
  default:
    print('AUTHENTICATION_FAILURE');
}

// Time took: 8 minutes
// All challenge successfully completed, now its your time to validate those answers and provide appropriate marking!
