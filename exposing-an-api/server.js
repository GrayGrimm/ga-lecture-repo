const express = require('express');
const app = express();

app.use(express.json());

let total = 0;

//Building our get route
//Shows the total of the calculator
app.get('/calculator', (req, res) => {
    //Add logic here
    //Return the current total of calculator
    res.status(200).json({ total }) //object notation { total }, .status(200) passes a status
})

app.post('/calculator', (req, res) => {  // Request,Response
    // get the number and operation from the request
    const number = req.body.number;
    const operation = req.body.operation;
    //Apply the operation to total
    if (operation === 'add') {
        total += number; // +=(shorthand) total = total + number
    } else if (operation === 'subtract') {
        total -= number;
    } else if (operation === 'multiply') {
        total *= number;
    } else if (operation === 'divide') {
        total /= number;
    } else {
        return res.status(400).json({ error: 'Invalid operation' });
    }

    //send back the updated total
    res.status(200).json({ total }); // the spaces around total are just for style and code readability
})

app.delete('/calculator', (req, res) => {
    total = 0;
    res.status(204).send();
})


app.listen(3000, () => {
    console.log('Server listening on port 3000');
});
