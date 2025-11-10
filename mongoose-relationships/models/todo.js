// models/todo.js
const mongoose = require('mongoose');

// new
const subtaskSchema = new mongoose.Schema({
  text: String,
  isComplete: Boolean,
});

const todoSchema = new mongoose.Schema({
  text: String,
  isComplete: Boolean,
  subtasks: [subtaskSchema],  //this embeds the schema
});

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;
