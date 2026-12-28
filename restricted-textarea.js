"use strict";

const textarea = document.getElementById("message");
const counter = document.getElementById("counter");

const maxLength = 100;

textarea.addEventListener("input", function () {
    // grabs the current text inside the box.
    // counts how many characters (including spaces) 
    // are in that text and saves the number to the 
    // characterCount variable.
    const characterCount = textarea.value.length;

    //show the progress, such as 10 / 60.
    counter.textContent = characterCount + " / " + maxLength;
    
    //Checking the Character Limit
    if (characterCount >= maxLength) {
        textarea.classList.add("limit-reached");
    } else {
        textarea.classList.remove("limit-reached");
    }
});