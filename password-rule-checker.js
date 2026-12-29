"use strict";

// password.addEventListener("input", function () {

//     const passwordCount = password.value.length;

    // function to check the length of the password.
    // const loginMessage = document.getElementById("message");
    // const errorMessage = document.getElementById("error");
    // const submitBtn = document.getElementById("submit");
    // const password = document.getElementById("pwd")

// password.addEventListener(Input, function() {

function hasMinimumLength(password) {
    return password.length >= 8;
}

// function hasMinimumLength(input) {
//     return input.length >= 8;
// }

//function to check if password has at least one number
function hasNumber(password) {
    const regexp = /[0-9]/;
    return regexp.test(password);
}

// function hasNumber(input) {
//     const regexp = /[0-9]/;
//     return regexp.test(input);
// }

//function to check if password has uppercase letter.
function hasUpperCaseLetter(password) {
    const regexp = /[A-Z]/;
    return regexp.test(password);
}

// function hasUpperCaseLetter(input) {
//     const regexp = /[A-Z]/;
//     return regexp.test(input);
// }

//function to return an array of missing rules.
function getFailedRules(password) {
    const failedRules = [];

    if (!hasMinimumLength(password)) {
        failedRules.push("minimum length");
    }

    if (!hasNumber(password)) {
        failedRules.push("number");
    }

    if (!hasUpperCaseLetter(password)) {
        failedRules.push("uppercase letter");
    }
    return failedRules;
}

// function getFailedRules(input) {
//     const failedRules = [];
    
//     if (!hasMinimumLength(input)) {
//         failedRules.push("minimum length");
//     }
//     if (!hasNumber(input)) {
//         failedRules.push("number");
//     }
//     if (!hasUpperCaseLetter(input)) {
//         failedRules.push("uppercase letter");
//     }
//     return failedRules;
// }

//Function to get display message of successful login
// function getMessage(password) {
//     if(hasMinimumLength(password) && hasNumber(password)
//          && hasUpperCaseLetter(password)) {
//         loginMessage.classList.add("login-successful");
//         errorMessage.classList.remove("login-successful");
//     } else {
//         loginMessage.classList.remove("login-successful");
//         errorMessage.classList.add("login-successful");
//     }
// }

// function to return valid password and failed rules.
function validatePassword(password) {
    const failedRules = getFailedRules(password);

    return {
        valid: failedRules.length === 0, 
        failedRules: failedRules
    };
}
// });

// function validatePassword(input) {
//     const failedRules = getFailedRules(input);

//     return {
//         valid: failedRules.length === 0,
//         failedRules: failedRules
//     }
// }

// });

//Sample checks
console.log(validatePassword('hello'));
console.log(validatePassword('Hello123'));
console.log(validatePassword('hello123'));
console.log(validatePassword('HELLOABC'));