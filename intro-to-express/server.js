const express = require('express'); // Requires a variable to be installed and storing it in the varaible express
const morgan = require('morgan');

const app = express(); //for express servers we need these two lines of code

//Hello World Route
// the express calls arealways above routes
//listen method is on the bottom all routes

//will always have a http method --> get 
//will alwasy have a path argument --> first argument, always a string
//will alwasy have a callBack function --> 
//  ever function will has a reference object and response object in the params


app.use(morgan('dev'));






//routes are sequential

app.get('/', (req,res) => { //will always have the (request,response) parameter (req,res)
    res.send('<h1>Hello World</h1>'); //will be switching send() with render() in the future
}) //The first argument '/' signifies the root path (localhost:3000 on your local server). (Can be changed to really anything just make sure to include it after '/' after 3000 in the browser)

app.get('/home', (req,res) => { //static route
    res.send('<h1>Home Page!</h1>');
})

//Query Parameters

app.get('/hello',(req,res) => {
    const name = req.query.name;
    const age = req.query.age;


    res.send(`Hello there ${name} I hear you are ${age} years old`);
});

//Route Parameters
app.get("/:itemNumber",(req,res) => {
    console.log(req.params.itemNumber);

    res.send(`<h1>Item ${req.params.itemNumber}</h1>`)
})


//declare a port
app.listen(3000, () => {
    console.log('Listening on port 3000') //common practice to have
}) //port 3000 is the traditional port for express
