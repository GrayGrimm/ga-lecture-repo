const mongoose = require('mongoose'); //brings the mongoose functionality to the file
//the below code is creating a schema with some rules about how a Todo should look in our database
const todoSchema = new mongoose.Schema({
    text: String,
    isComplete: Boolean,
});
// this line runs the schema through the model method and allows us to use database transactional functionality
const Todo = mongoose.model('Todo', todoSchema)

module.exports = Todo; //This line exports our model