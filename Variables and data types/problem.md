Thats a pretty hard problem for me and i liked it cause it forced my thinking, i dont like too easy stuffs. My mind was Thinking okey you first defined totalRequests, then again defined totalRequest in a block state. Though it is block level, but we have also named the global level the same. So that means even if it is called, its value will be modified to 5 cause the block one was defined after the global so it will rewrite it. So the value would be 5+1 which is 6. Then i though wait you are declearing the same variable 2 times, with let, yeah one is definately different in scope but you are defining the same variable, and global also do is called in block, so shouldnt it throw error? The rest is easy . I have provided my answer in the code: const serviceName = "Auth_Service";

let totalRequests = 100;



{

    let totalRequests = 5;

    const localTimeout = 3000;

    

    totalRequests = totalRequests + 1;

    // [Checkpoint A] What are the values of serviceName and totalRequests here?

    // My Answer: serviceName is Auth_Service, totalRequest is 6

}



// [Checkpoint B] What happens if we try to console.log(localTimeout) here?

// My Answer: ReferenceError

// [Checkpoint C] What is the value of totalRequests here?

// My Answer: 100----------- Another thing i noticed is when i ran : const globalSystem = "Production API"; // Globally accessible 



{

    const blockSecret = "Database_Password_XYZ";

    console.log(globalSystem); // Works: Output: Production API

    console.log(blockSecret); // Works: Output: Database_Password_XYZ

}



console.log(globalSystem); // Works

console.log(blockSecret); // Doesn't work



--------------- i got [Running] node "e:\backend-learning-notes\Variables and data types\main.js"

Production API

Database_Password_XYZ

Production API

e:\backend-learning-notes\Variables and data types\main.js:10

console.log(blockSecret); // Doesn't work

            ^



ReferenceError: blockSecret is not defined

    at Object.<anonymous> (e:\backend-learning-notes\Variables and data types\main.js:10:13)

    at Module._compile (node:internal/modules/cjs/loader:1873:14)

    at Object..js (node:internal/modules/cjs/loader:2013:10)

    at Module.load (node:internal/modules/cjs/loader:1596:32)

    at Module._load (node:internal/modules/cjs/loader:1398:12)

    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)

    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)

    at node:internal/main/run_main_module:33:47



Node.js v26.3.0



[Done] exited with code=1 in 0.077 seconds

----------but when i ran this let userAge = 15;



const userGender = 'male';





userAge = 17

userGender = 'female'

console.log(userAge);

console.log(userGender);





------- i got [Running] node "e:\backend-learning-notes\Variables and data types\main.js"

e:\backend-learning-notes\Variables and data types\main.js:7

userGender = 'female'

           ^



TypeError: Assignment to constant variable.

    at Object.<anonymous> (e:\backend-learning-notes\Variables and data types\main.js:7:12)

    at Module._compile (node:internal/modules/cjs/loader:1873:14)

    at Object..js (node:internal/modules/cjs/loader:2013:10)

    at Module.load (node:internal/modules/cjs/loader:1596:32)

    at Module._load (node:internal/modules/cjs/loader:1398:12)

    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)

    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)

    at node:internal/main/run_main_module:33:47



Node.js v26.3.0



[Done] exited with code=1 in 0.061 seconds----------- one time js is working like a compiled language, one time like a interpreted language, i tried researching but explainations was out of my beginner head. Yeah thats out of roadmap, but i am thinking why js is gay 😁