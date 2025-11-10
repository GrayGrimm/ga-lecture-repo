const titleElement = document.querySelector('#main-title');

console.dir(titleElement);

const paraElement = document.querySelector('.cool');

console.dir(paraElement);

paraElement.textContent = 'This is where the text goes'; // replaces whatever text that was there

// change the style
titleElement.style.textAlign = 'center';

const bodyElement = document.querySelector('body');
console.dir(bodyElement);

const h2Element = document.createElement('h2');
console.dir(h2Element);
h2Element.textContent = 'Comments section';
