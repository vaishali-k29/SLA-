const express = require ('express');

const app =  express();
app.use(express.json())



app.post('/task',(req,res)=>{
    const {name,age} = req.body;
    const taskss = {
        name,
        age
    };
    
    res.status(201).json(taskss)
    res.send(taskss)
})


// app.get('/task',(req,res)=>{
//     res.json(task)
// })


const port = 3001;
app.listen(port,()=>{
    console.log("server is running");
})
