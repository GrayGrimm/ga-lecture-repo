// this is a single line comment

/*for multi line comments
this is a comment */

// function to print a message to the console.
console.log('This is a message that prints to the terminal.');

// A variable holds data for us to reference at another line in the program.

// let
// const

let favSnack = 'No bake Cookies';

console.log('the original value of favSnack: ',favSnack);

favSnack = 'Chocolate Chip Cookies';
// reassigning the value of favSnack
console.log(favSnack);

const startingNumber = 2000;

console.log(startingNumber);
// startingNumber = 1000; // this will throw an error because we cannot reassign a const variable

// when in doubt use the let key
// when you want a variable that doesnt change use const
// make sure to follow the naming conventions

//=====================================================================
// Primitive Data Types

// sting
// number
// boolean
// undefined
// null

// string

//can be text, numbers, symbols, etc.
// wrapped in quotation marks
// ''
// ""
// ``

//example of string in single quotes
    // 'Hello World'

// example of string in double quotes
    // "Hello World with double quotes"
// Use double quotes when using appostrophes in a string
    // "Hello, I'm a string with double quotes"

// example of string in backticks aka smart quotes
    // `Hello, I'm a string with smart quotes` 

//===========
// number
// can be integers or decimals
// can be negative or positive
// no quotes around numbers
// example of a number
1234
// example of a decimal number
12.34

//===========
// boolean
// can be true or false
// no quotes around boolean values
true
false
// example of a boolean
let isRaining = false;


//===========
// undefined
// a variable that has been declared but not assigned a value
let myVariable;
console.log(myVariable); // this will print undefined


//===========
// null
// a variable that has been explicitly assigned a null value
let myNullVariable = null;
console.log(myNullVariable); // this will print null


