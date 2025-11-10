const http = require('http');
const express = require('express');


const app = express();

app.use((req, res, next)=>{
    console.log('Middleware executed 1');
    next();
})

app.use((req, res, next)=>{
    console.log('Middleware executed 2');
    next();
})

app.use((req, res, next)=>{
    console.log('Middleware executed 3');
    next();
})




const server = http.createServer(app);
server.listen(3001);