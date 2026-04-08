"use strict";
// Primitive Types
// string, number, boolean:
let userName = "Abdul Haseeb";
let age = 18;
let isStudent = true;
// Array
let subjects = ["Math", "Computer", "English"];
;
// Object using Interface:
let student = {
    name: "Abdul Haseeb",
    age: 18,
    isStudent: true,
    subjects: ["Math", "Computer", "English"],
    address: {
        city: "Karachi",
        country: "Pakistan"
    }
};
// Function (Stong Typing)
function greetStudent(std) {
    return `Hello ${std.name}, you are ${std.age} years old from ${std.address.city}`;
}
// Function with parameters:
function multiply(a, b) {
    return a * b;
}
// Output:
console.log(greetStudent(student));
console.log("Multiplication:", multiply(5, 4));
console.log("Subjects:", student.subjects);
