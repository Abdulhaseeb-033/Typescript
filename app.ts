// Primitive Types
// string, number, boolean:
let userName: string = "Abdul Haseeb";
let age: number = 18;
let isStudent: boolean = true;

// Array
let subjects: string[] = ["Math", "Computer", "English"];

// Custom Type:
type Address = {
    city: string;
    country: string;
};

// Interface:
interface Student {
    name: string;
    age: number;
    isStudent: boolean;
    subjects: string[];
    address: Address;
};

// Object using Interface:
let student: Student = {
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
function greetStudent(std: Student): string{
    return `Hello ${std.name}, you are ${std.age} years old from ${std.address.city}`;
}

// Function with parameters:
function multiply(a: number, b: number): number {
    return a*b;
}

// Output:
console.log(greetStudent(student));
console.log("Multiplication:", multiply(5,4));
console.log("Subjects:", student.subjects);