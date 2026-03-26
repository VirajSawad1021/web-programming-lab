// ============================================================
//  Lab 2 – Intro to JavaScript
//  Topics: var/let/const, function, arrow function, object,
//          map, filter, spread operators
// ============================================================


//  1. var / let / const 
console.log("=== var / let / const ===");

var city = "Kathmandu";   // function-scoped, can be re-declared
let count = 0;             // block-scoped, can be reassigned
const PI = 3.14159;       // block-scoped, cannot be reassigned

count = 10;
console.log("var city :", city);
console.log("let count:", count);
console.log("const PI :", PI);

// Block scope demo
{
  let blockVar = "I am block-scoped";
  var globalVar = "I leak outside the block";
  console.log(blockVar);   // visible here
}
// console.log(blockVar); ← ReferenceError
console.log(globalVar);    // visible – var escapes the block


//  2. Regular Function 
console.log("\n=== Regular Function ===");

function greet(name) {
  return "Hello, " + name + "!";
}

function add(a, b) {
  return a + b;
}

console.log(greet("Viraj"));
console.log("3 + 4 =", add(3, 4));


//  3. Arrow Function 
console.log("\n=== Arrow Function ===");

// Single-expression arrow — implicit return
const multiply = (a, b) => a * b;

// Single param — parentheses optional
const square = n => n * n;

// Multi-line arrow — needs explicit return
const divide = (a, b) => {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
};

console.log("multiply(3, 5):", multiply(3, 5));
console.log("square(7)     :", square(7));
console.log("divide(10, 2) :", divide(10, 2));
console.log("divide(10, 0) :", divide(10, 0));


//  4. Object 
console.log("\n=== Object ===");

const student = {
  name: "Ram",
  age: 21,
  major: "BCT",
  // Method shorthand
  introduce() {
    return `I am ${this.name}, ${this.age} years old, studying ${this.major}.`;
  }
};

console.log(student);
console.log(student.introduce());

// Add / update properties dynamically
student.gpa = 3.8;
student.name = "Ram Sharma";
console.log("Updated student:", student);

// Object destructuring
const { name, age, major } = student;
console.log("Destructured — name:", name, "| age:", age, "| major:", major);


//  5. Array.map 
console.log("\n=== Array.map ===");

const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(n => n * 2);
const asString = numbers.map(n => `item-${n}`);

console.log("Original :", numbers);
console.log("Doubled  :", doubled);
console.log("Labeled  :", asString);


//  6. Array.filter 
console.log("\n=== Array.filter ===");

const evens = numbers.filter(n => n % 2 === 0);
const greaterThan3 = numbers.filter(n => n > 3);

console.log("Evens        :", evens);
console.log("Greater than 3:", greaterThan3);

// Chaining map + filter
const doubledEvens = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2);
console.log("Filtered then doubled:", doubledEvens);


//  7. Spread Operator 
console.log("\n=== Spread Operator ===");

// Spread with arrays — merge, copy, insert
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];
const copy = [...arr1];          // shallow copy
const withMiddle = [0, ...arr1, 3.5, ...arr2, 7];

console.log("arr1          :", arr1);
console.log("arr2          :", arr2);
console.log("Merged        :", merged);
console.log("With inserted :", withMiddle);

// Spread with objects — merge, override
const defaults = { theme: "light", lang: "en", fontSize: 14 };
const userPrefs = { lang: "np", fontSize: 16 };
const config = { ...defaults, ...userPrefs };  // userPrefs overrides defaults

console.log("defaults  :", defaults);
console.log("userPrefs :", userPrefs);
console.log("config    :", config);

// Spread as function arguments
const nums = [9, 3, 7, 1, 5];
console.log("Max:", Math.max(...nums));
console.log("Min:", Math.min(...nums));


//  Rest parameter (inverse of spread) 
console.log("\n=== Rest Parameter ===");

function sum(...values) {
  return values.reduce((acc, v) => acc + v, 0);
}

console.log("sum(1,2,3)      :", sum(1, 2, 3));
console.log("sum(10,20,30,40):", sum(10, 20, 30, 40));
