//using express
const express = require('express');
const mongoose = require('mongoose')

//create an instance of express
const app = express();
app.use(express.json())

//sample in memory storage for todo items
// let todos = []

//connecting mongodb
mongoose.connect('mongodb://localhost:27017/my-app')
.then(()=>{
    console.log("DB Connected")
})
.catch((error)=>{
    console.log(error)
})

//creating schema
const todoSchema =new mongoose.Schema({
    title:string,
    description:string
})

//creating model
const todoModel = mongoose.model('Todo',todoSchema);

//create a new todo list
app.post('/todos',(req,res)=>{
    const {title,description} = req.body;
    const newTodo = {
        id: todos.length+1,
        title,
        description
    };
    todos.push(newTodo);
    console.log(todos);
    res.status(201).json(newTodo)
})

//Get all items
app.get('/todos',(req,res)=>{
    res.json(todos)
})



//start the server
const port = 3000;
app.listen(port, ()=>{
    console.log("server is running")
})
