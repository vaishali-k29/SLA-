const express = require('express')
const app= express();



app.use(express.json());
app.use('',)

const port= 5000;
app.listen(port,()=>{
    console.log("server is running")
})