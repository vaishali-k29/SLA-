Day 1
01.12.2025
{  domain-aws cloud use pani purchasse in go daddy
  req-req.header,req.body
  res-res.data }

1. Node.js 
    1.what is nodejs
        Node.js is a tool that lets you run JavaScript outside the browser.
        Normally, JavaScript runs only in browsers like Chrome.
        But with Node.js, you can run JavaScript on your computer/server.
    2.backend
        Backend is the behind-the-scenes part of a website/app.
        Backend = brain of an app.
    3.frontend
        Frontend is the visible part of a website/app.
        Frontend = face of the app.

2. concept
    1.http and https
        http:Hyper Text Transfer Protocol.
        Not secure,No encryption,No lock icon,Data can be hacked
        https: Hyper Text Transfer Protocol Secure.
        Secure,Encrypted,Has lock icon,Data is safe
    2.API - Application Programming Interface
        bridge between frontend and backend
        allows apps to communicate
        request + response system
    3.DB-DataBase
        Store room for your data.
            Users = Items
            Database = Store room
            API = Store room manager (gets items when you ask)

3. Server Create
    request- Client → Server[Asking for something]
    response- Server → Client[Giving back something]
    head and body of request and response
        status - 200
        server error - 500
        Bad Request (client mistake) - 400 
        Not Found - 404
   
Day 2
02.12.2025 (online-rain)  

1. Hospital Appointment Booking System task  [mini project] 
        
Day 3
03.12.2025 (online-rain)  

1. modules in node
    A module is collection of functions and it contains reusable piece of code .
        types:
            1.core module - ones that come built-in and do not require installation.
            [fs,http,https,os,path]
            2.local module - custom file
            3.third party module - modules created by the community and installed using npm (Node Package Manager).
            [Express,Mongoose,Axios]
            4.fs module - [File System] 
            It allows you to work with files and folders on your computer reading, writing, updating, deleting, etc.
            [Append]

Day 4
04.12.2025

[synchronous - blocking, Asynchronous - non-blocking]
1. why nodejs?
    1.Fast: Because it uses the V8 engine, Node.js runs code very quickly.
    2.Scalable : it can handle many users at the same time without creating a new thread for each user.
    3.Non-blocking : It doesn’t wait for tasks (like reading files or database).
    So it is efficient and lightweight.

2. Single-Threaded Event Loop?
    1.Node.js runs on one main thread (not multiple threads like Java, PHP).
    2.But still it can handle thousands of requests.

3. Event Loop?
    Mechanism in Node.js handling asynchronous callbacks non-blockingly.
 

4. Mechanism for Handling Asynchronous Tasks?
    1.Node.js does not wait for slow tasks.
    2.Node sends these tasks to background (libuv thread pool) and continues doing other work.
    3.When the task finishes, the result is sent back to the event loop.

5. Callback?
   Function passed to another function to execute after an async task

6. simple working of Nodejs
    1.Request comes
    2.Event loop checks the request
    3.If task is fast → handle immediately
    4.If task is slow → send to background thread
    5.When completed → callback comes
    6.Event loop runs the callback
    7.Node continues handling more requests without stopping
        This is why Node.js is fast and scalable.

7. Path Module ?
    The path module helps you work with file paths and directory paths in Node.js.
    What it can do?
        1.Join two paths
        2.Get file name
        3.Get folder name
        4.Get file extension

8. Event-Driven Architecture
    Your code waits for events to happen
    When an event occurs → a function runs automatically
    Event = something happening
        Example: click, message received, request completed

9. EventEmitter
    Node.js has an object called EventEmitter
    It is used to create, listen, and handle events.
    
Day 5
05.12.2025

1. REPL  - Read Evaluate Print Loop
    Read → It reads whatever you type.
    Evaluate → It runs (executes) that code or command.
    Print → It shows you the result immediately.
    Loop → It repeats this again and again until you stop.

2. CORS - mechanism controlling access to resources from different origin.

3. Routing - Routing lets you move between pages in a React app without reloading the browser.

4. gitignore -  .gitignore will be ignored by Git.

5. json - javascript object notation 
    {
        key:value
    }

Day 6
08.12.2025

1. express-url passing,installation(npm i express)

2. mongoose-(npm i mongoose)

3. mongodb-install ,learn in mongodb atlas(mongodb://localhost:27017) 

Day 7
09.12.2025

1. MongoDB Basic Insert Operations [ InsertOne & InsertMany Demo ]
use schoolDB
show collections
db.students.insertOne(
  {name : "vaishu",age : 22,city : "chennai"}
  )
db.students.insertMany([
  {name : "sumuuuu",age : 72,city : "kumbakonam"},
  {name : "santhosshhhh",age : 102,city : "kuppathotti"}
  ])
  show collections

2. comparison operator
    1.>  - $gt
    2.>= - $gte
    3.<  - $lt
    4.<= - $lte
    5.=  - $eq
    6.!= - $ne
    7.value in array - $in
    8.not in array - $nin

    db.students.find()
    db.students.find.pretty()
    db.students.find({age : 25}).pretty()
    db.students.find({age : {$gt : 25}})



Day 8
10.12.2025 

1. Logical Operator
    1. && $and -- $and : [{age }]


