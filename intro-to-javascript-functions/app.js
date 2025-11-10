// Functions
// Function is a reusable block of code that performs a specific task
/* function name() {
    statements;
    return statement;
    } */
   // this is how we declasre or define a function
//    function printMyDogsNames() {
//     console.log('I have 2 dogs');
//     console.log('My oldest dog is named Lucy');
//     console.log('My youngest dog is named Max');
//    }
// // this is how we call or invoke a function
// printMyDogsNames();

// Parameters

// function printMyDogsNames(dogName) { // dogName is the parameter
// console.log('I have a dog');
// console.log(`My dog is named ${dogName} `);
// }
// printMyDogsNames('Dexter');
// printMyDogsNames('Max');
// printMyDogsNames('Lucy'); // the thing in the function is called an argument

// stop light function
// function trafficLightAction(lightColor) {
//     if (lightColor === 'green') {
//         console.log('Go');
//     } else if (lightColor === 'yellow') {
//         console.log('Slow down');
//     } else if (lightColor === 'red') {
//         console.log('Stop');
//     }
// }
// trafficLightAction('green');
// trafficLightAction('yellow');
// trafficLightAction('red');

// // do math function
// function doMath (firstNumber, secondNumber, operator) {
//     if (operator === 'add' ) {
//         console.log(firstNumber + secondNumber);
//     } else if (operator === 'subtract') {
//         console.log(firstNumber - secondNumber);
//     }
// }

// doMath (5, 3, 'add');
// doMath (5, 3, 'subtract');

// values of a prompt are strings so when you put 2 numbers itll combine 
// with string concatenation instead of adding them

// the return key
// function addOOne(num) { 
//     return num + 1; // this will return 4 but not print it to the console
// }

// console.log(addOOne(3)); // this will print the returned value to the console
// console.log simply prints the value to the console
// the return statement returns the value to the caller of the function

// example of calling a function in a funciotn definition

const createADog = (newDog) => {
    let newDogInThePack = `${newDog} the dog`;
    return newDogInThePack;
}

function addDogToPack(dog) {
    let newDog = createADog(dog);
    let dogPack = [];
    dogPack.push(dog);
    return dogPack
}

console.log(addDogToPack(prompt('What is your dogs name?')));