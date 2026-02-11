// const http=require('http')
// const Server=http.createServer((req,res)=>{
    
// })
// Server.listen(5000,()=>{
//     console.log('server is running')
    
// })



// const http=require('http')

// const fs=require('fs')
// const server=http.createServer((req,res)=>{
//     fs.writeFileSync('demo.txt','Hello nodejs')
// })
// server.listen(5000,()=>{
//     console.log('server is running')
// })




// const http=require('http')

// const fs=require('fs')

// const server=http.createServer((req,res)=>{
//     res.writeHead(200,{'convert-type':'text/html'})
//     data= fs.readFileSync('index.html','utf8')
//     console.log(data)

//     res.end(data)
// })

// server.listen(5000,()=>{
//     console.log('server is running')
// })


const express = require("express");
const mongoose = require("mongoose");

const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/authDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/api/users", userRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
