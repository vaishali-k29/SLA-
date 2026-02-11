
const express = require("express")


const app = express();

app.get('/',(req,res)=>{
    res.send("welcome to express server")
})
app.get('/about',(req,res)=>{
    res.send("hello")
})

const port = 5001
app.listen(port,()=>{
    console.log(`server is running in the port ${port}`)
})