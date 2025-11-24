// 1 — Reverse a String (Easy)

//Prompt:
//Write a function that returns the reverse of a given string.

function reverseString(str) {
return str.split("").reverse().join("");
}

// TESTS
console.log(reverseString("Hello world") === "dlrow olleH");
console.log(reverseString("abc") === "cba");
console.log(reverseString("") === "");