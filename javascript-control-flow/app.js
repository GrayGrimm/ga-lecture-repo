// sequential flow

// console.log('First');
// console.log('Second');
// console.log('Third');

// branching flow
// let benIsHungry = true;

// if (benIsHungry) {
//     console.log('Ben is ready to eat');
// } else {
//     console.log('Ben has eaten too many Doritos');
// }

// // looping flow

// for(let i = 0; i < 10; i++) {
//     console.log(`This is the value of the interval: ${i}`);
// }


// //=======================================================

// Equality operators
// == or ===

// === 'strict equality'
// == 'loose equality'
// best practice is to use ===

// let playerScore = 0;

// if (playerScore === 100) {
//     console.log('You win!');
// } else {
//     console.log('Keep trying');
// }

// Relational operators
// <
// >
// <=
// >=
// let playerPoints = 105;

// if (playerPoints >= 100) {
//     console.log('You win!');
// } else {
//     console.log('Keep trying');
// }

// logical operators
// && 'and'
// || 'or'

// logical OR ( || )

// write a logical or that checks if a dogs name is 'Lucy' or 'Harvey'
// let dogOne = 'Frank';
// let dogTwo = 'Harvey';

// if (dogOne === 'Frank' || dogTwo === 'Harvey') {
//     console.log('One of the dogs is Frank or Harvey');
// }

// The not operator
// !
// inverts the value of a boolean
// !true // evaluates to false
// !false // evaluates to true

// !== // strict not equal

// example

// let employeeLevel = 'Clerk';

// if a member of the organization is not a mangager
// if (employeeLevel !== 'Manager') {
//     console.log('You are not allowed access to this area');
// }

// example !
// let playerHasWon = false;

// if (playerHasWon === false) {
// do some logic here
// check the conditions on if the player has done things to win
//     if (winningThing) {
//         playerHasWon = !playerHasWon;
//     } else {
// console.log('You must continue playing');
//     }
// }

// restart the game
// if (restart === 'yes') {
//     playerHasWon = !playerHasWon;
// }

//==========================================================

//Branching

// if statements

// if (condition) {
// do something if the one condition is true
// }

// if else statements

// if (heads) {
//     console.log('You win');
// } else {
//     console.log('You lose');
// }

// if else if statements
// if (score >= 90) {
//     return 'A';
// }else if (score >= 80) {
//     return 'B';
// } else if (score >= 70) {
//     return 'C';
// } else if (score >= 60) {
//     return 'D';
// } else {
//     return 'F';
// }

// writing a conditional statement
// let color;
// if (color === 'green') {
//     console.log('Go');
// } else if (color === 'yellow') {
//     console.log('Slow');
// } else if (color === 'red') {
//     console.log('Stop');
// } else {
//     console.log('Whatever');
// }


//=================================================================

// Looping
// is a control structure that allows you to repeat a block of code multiple times

// for loop
// for (let i = 0; i < 0; i++) {
//     // do something
//     console.log(i);
// }
//====================== You Do ======================================
// Write a for loop that iterates from 1 - 20 and logs out the square of each number.
// 1 squared is 1
// 2 squared is 4
// 3 squared is 9
// 4 squared is 16
// [...]
// 20 squared is 400


// for (let i = 1; i <= 20; i++) {
//     console.log(i + " squared is " + i*i);

// }

//or

// for (let i = 1; i <= 20; i++) {
//     let square = i*i;
//     console.log(`${i} squared is ${square}`);
// }

// Truthy & Falsy

// null is falsy
//undefined is falsy
// 0 is falsy
// '' is falsy
// NaN is falsy
// false is falsy
// everything else is truthy

// single line if statement
// if (condition) doSomething();
// val = 1;
// if (val === 1) console.log('This code will run only if val equals 1');

// Nested Branching Statements

// const dayOfTheWeek = 'Friday';
// const isAfternoon = true;

// if (dayOfTheWeek === 'Friday') {
//     if (isAfternoon) {
//         console.log('Almost the weekend!');
//     } else {
//         console.log('Happy Friday Morning!');
//     }
// } else {
//     console.log("It's not Friday");
// }

//Ternary Operator

// const num = 100;

// if (num > 5) {
//     console.log('Number is greater than 5');
// } else {
//     console.log('Number is less than or equal to 5');
// }

// Ternary operator
// num > 5 ? console.log('Number is greater than 5') : console.log('Number is less than or equal to 5');

// num > 5 is our condition
// The condition is followed by a ?
// An expression to execute if the condition is true or truthy
// A colon :
// An expression to execute if the condition is false or falsy
// Example of a ternary operator
// const num = 7;
// let message = num > 5 ? 'num is larger than 5' : 'num is 5 or less';

// console.log(message);
// replaces 
// let output;

// if (num > 5) {
//   output = 'num is larger than 5';
// } else {
//   output = 'num is 5 or less';
// }

// console.log(output);

// switch statements
// Look into using the switch statement instead of if…else if you have more 
// than three code paths, and your conditionals always check the same variable

// if...else if...else statements

// const seasonCheck = 'winter';

// if (seasonCheck === 'summer') {
//     console.log("It's the Summer!");
// } else if (seasonCheck === 'fall') {
//     console.log("It's Fall now!");
// } else if (seasonCheck === 'winter') {
//     console.log('Brrr!');
// } else if(seasonCheck === 'spring') {
//     console.log("It's Spring!");
// } else {
//     console.log('Invalid Season');
// }

// switch statement

// const seasonCheck = 'winter';

// switch (seasonCheck) {
//     case 'summer':
//         console.log("It's Summer now!");
//         break;
//     case 'autumn':
//     case 'fall':
//         console.log("It's Fall now!");
//         break;
//     case 'winter':
//         console.log('Brrrr!');
//         break;
//     case 'spring':
//         console.log("It's Spring now");
//         break;
//     default:
//         console.log('Invalid Season');
// }

// while loops
// the while loop is the go to when the number of iterations is unknown

// let number = 1;

// while (number <= 10) {
//     console.log(number);
//     number++;
// }

// do while loops
// the do while loop is similar to the while loop, but it guarantees that the code block
// will run at least once before checking the condition

// let num = 120;

// do {
//     console.log(`${num} is even`);
//     num += 2; // increment by 2 to keep it even
// } while (num <= 10);
// The code inside the do...while loop will execute once,
// even though 120 is not less than or equal to 10.
// This is because the condition is checked after the code block has executed.

// Loose Equality
// Loose equality (==) checks for value equality, but not type equality.
// It performs type coercion if the types are different.
// For example, 5 == '5' is true because the string '5' is coerced to a number before comparison.
// However, 5 === '5' is false because the types are different (number vs string).

// Truthy, Falsy, and Logical Operators

// The logical || (OR) operator checks each expression from left to right and returns the first truthy value.
// If all expressions are falsy, it returns the last falsy expression.

// 'hello' || 'goodbye'; // returns 'hello'
// 0 || null; // returns null
// The power of || lies in its ability to provide a default value. Example:
// const username = getUsername() || 'Guest';
// if getUsername() returns a truthy value (e.g, a username string), it will be assigned to username.
// If it returns a falsy value (e.g, null or undefined), 'Guest'

//The logical && (AND) operator evaluates expressions and returns the first
//falsy operand it encounters. If all operands are truthy, it returns the last truthy operand:
// 'hello' && 'goodbye'; // returns 'goodbye'
// 0 && null; // returns 0

// const multiply = (numA, numB) => numA * numB;

// console.log(multiply(3, 4));

// when working with a single parameter, we can omit the parentheses entirely
// const addTwo = num => {
//     console.log(num + 2);
// }
// addTwo(2);

//commining both above concepts
// const double = num => num * 2;
//     console.log(double(5)); // returns 10

//JavaScript has the option to specify default parameters. By specifying a 
// default, name will always equal 'friend' unless an argument is supplied!
// This overrides the default behavior of name being undefined unless an
// argument is passed.
// const sayHi = (name = 'friend') => {
//     console.log(`Hi ${name}!`);
// }
// sayHi(); // Hi friend!
// sayHi('Luffy'); // Hi Luffy!

// Hoisting
// Hoisting is a JavaScript mechanism where variables and function declarations are moved
// to the top of their containing scope during the compilation phase.
// This means you can use variables and functions before they are declared in the code.
// console.log(declarationAdd(5, 10)); // Works because declarationAdd is hoisted
// declarationAdd(5, 10);

// expressionAdd(5, 10); // Throws an error because expressionAdd is not hoisted

// function declarationAdd(a, b) {
//     return a + b;
// }
// const expressionAdd = function(a, b) {
//     return a + b;
// }
// above code will throw an error because expressionAdd is not hoisted


// If fewer arguments are passed than parameters defined, 
// the parameter variables without a matching argument would be undefined.
// const add = (numA, numB, numC) => {
//   return numA + numB + numC;
// }

// console.log(add(5, 2));
// Prints: NaN

//The rest parameter syntax allows us to represent an indefinite number of arguments as an array.
// each argument is condessed into an array called scores
// function calcAve(...scores) {
//     let total = 0;
//Loop over the scores array to tally up the total
// for(let i = 0; i < scores.length; i++) {
// total = total + scores[i]
// }
// Divide the total by the number of scores to get the average
// return total / scores.length;
// }
// calcAve(1, 2, 3, 4, 5, 6, 7, 8, 9, 10); // Returns 5.5
// console.log (calcAve(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)); // Prints: 5.5

//Immediately Invoked Function Expression, or IIFE (pronounced “iffy”). 
// This is a special kind of function that runs as soon as it is defined.
// (() => {
//   'use strict';
  // your code here
// })();
// The IIFE is defined using parentheses around the function declaration,
// and it is immediately invoked by adding another set of parentheses at the end.

// nesting functions
// We can define functions within functions!

// example of a nested function
const title = 'This is the title of my cool book';

const toTitleCase = (string) =>{
    const capitalize = (word) =>{
        return word.slice(0,1).toUpperCase() + word.slice(1)
    }
    let strArr = string.split(' ');
    strArr.forEach((el, i) => strArr[i] = capitalize(el));
    return strArr.join(' ');
}

toTitleCase(title); // This Is The Title Of My Cool Book
console.log(toTitleCase(title)); // Prints: This Is The Title Of My Cool Book