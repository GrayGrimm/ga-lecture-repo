// javascript arrays

// we can create an array 
// const nums = [12, 12, 'Ben',[1,2,3], 90 => { console.log('Hello)}')}];


// You Do
// const movies = [
//     'Transformers',
//     'Underworld',
//     'Resident Evil'
// ]
// console.log(movies);
//READING An ARRAY

// const firstMovie = movies[0]; // Will store Transformers
// console.log(movies.length); // .length gets the length of the array. Becomes prevelant with for loops

// console.log('This is the last movie: ', movies[movies.length - 1]); //do this way
// or
// console.log(movies.at(-1)); // the at() method

// Manipulation

//Updating existing elements
// movies[0] = 'Iron Man';

// console.log(movies);

// Adding Elements
// array.push(); to add to te endd of the array

// movies.push(
    // 'Transformers',
    // 'Halloween'
//  )
// console.log(movies);

// Removing Elements 
// array.pop(); removes a single eleemt from the end of the array

// movies.pop()

// console.log(movies);

// unshift() add element to the front of the array

// const movies = [
//     'Transformers',
//     'Underworld',
//     'Resident Evil'
// ]
// console.log(movies);

// movies.unshift('thor', 'John Wick');
// console.log(movies);
// movies.shift()
// console.log(movies);
//Iteration
//Using a for loop

const movies = [
    'Transformers',
    'Underworld',
    'Resident Evil',
    'Harry Potter',
    'Twilight'
]
console.log(movies);


// for (let idx = 0; idx < movies.length; idx++) {
//     console.log(movies[idx]);
// }

// to number the list array items
// for (let idx = 0; idx < movies.length; idx++) {
//   console.log(`${idx + 1}. ${movies[idx]}`); // adds 1 + . to the index-idx
// }


// for...of evolve into
// for (let movie of movies) {
//   console.log(movie);
// }

//break
// for(let movie of movies) {
//     if(movie === 'Resident Evil') break;
//     console.log(movie);
// }
// Continue
// for(let movie of movies) {
//     console.log("Another iteration");
//     if(movie === 'Transformers')continue;
//     if(movie === 'Resident Evil')break;
//     console.log(movie);
// }
// forEach()


console.log("Another iteration");
// join()
// const movieString = movies.join(' - ');

// console.log(movies);
// console.log(movieString);

// Copying Arrays
// The Spread Syntax ... is a concise way to duplicate an entire array:
// example:
const twoMovies = [...movies];
console.log(twoMovies);

console.log("Another iteration");
// slice to copy part of an array
//sytax .slice(), .slice(start), .slice(start, end)
// const twoMovies = movies.slice(2);
// console.log(twoMovies);
//copy an array and add elements
// const moreMovies = ['The Matrix', ...movies];
// console.log(moreMovies);

// console.log(movies);
// console.log(twoMovies);

// movies[1] = 'Spider-man';

// console.log(movies);
// console.log(twoMovies);

//The above are considered shallow copies
// A deep copy aka a deep clone
//we use structuredClone() to do this
let deepCopy = structuredClone(movies);

deepCopy[1] = 'Prometheus';

console.log(movies);
console.log(deepCopy);