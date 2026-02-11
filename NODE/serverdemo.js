const http = require ("http");


const server = http.createServer((req,res)=>{
    if (req.url === '/about'){
        res.end("This is an about page")
    }
    else if (req.url === '/data'){    
        let name = "vaishu"
        res.end(`This is a data page ${name}`)
    }
    else{
        res.end("Welcome to home")
    }
})
const port = 5000
server.listen(port,()=>{
    console.log(`server is running in the port ${port}`)
})
