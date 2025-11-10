// Javascript Scope
// {} create a scope in js
// Elements inside can't be access from the outside.
//Global Function
//Function Scope
//Block Scope
// Scopes (variable isolation, code readability, memory efficiency)

//Function Scope: When you declare a variable inside a function it can only be
//accessess within that function, that includes the functions parameters.

//Block Scope: if you declare a variable inside a code block {} such as
//within an if statement or a for loop.

//example
// const addNums = (numA) => {
//     const numB = 10;
//     console.log(numA + numB);
// }
// addNums(5);

// let isLoggedIn = true;

// if (isLoggedIn) {
//     const username = 'Frisco';
//     console.log(username);
// }
// console.log(isLoggedIn)

const chooseDinner = () => {
  let isHungry = true;
  let mainDish;

  if (isHungry) {
    mainDish = 'meatloaf';
  } else {
    mainDish = 'corn';
  }
  // Note how variables that are part of the outer function scope
  // (created by the function) are available to blocks inside its scope!

  console.log(`Dinner tonight is ${mainDish}`);
  // Prints: 'Dinner tonight is Meatloaf'
}

chooseDinner();

// Outside of the function, the variables declared within are unavailable.
// console.log(mainDish);
// ERROR: ReferenceError: mainDish is not defined
