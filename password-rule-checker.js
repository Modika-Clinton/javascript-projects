"use strict";

// function to check the length of the password.
function hasMinimumLength(password) {
    return password.length >= 8;
}

//function to check if password has at least one number
function hasNumber(password) {
    const regexp = /[0-9]/;
    return regexp.test(password);
}

//function to check if password has uppercase letter.
function hasUpperCaseLetter(password) {
    const regexp = /[A-Z]/;
    return regexp.test(password);
}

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

//function to return valid password and failed rules.
function validatePassword(password) {
    const failedRules = getFailedRules(password);

    return {
        valid: failedRules.length === 0, 
        failedRules: failedRules
    };
}

//Sample checks
console.log(validatePassword('hello'));
console.log(validatePassword('Hello123'));
console.log(validatePassword('hello123'));
console.log(validatePassword('HELLOABC'));