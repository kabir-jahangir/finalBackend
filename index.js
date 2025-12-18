// =========all require

const express = require('express');
const app = express();
const cors = require('cors')
const port =8000
const mongoose = require('mongoose');
const dbConnection = require('./db');
const  route  = require('./src/routes/routes');
require('dotenv').config()



// ==============middle ware
app.use(express.json())
app.use(cors())
app.use(route)

dbConnection()



// =========run port
app.listen(port, (err)=>{
    if(err){
        console.log(err)
    }else{
        console.log(`this app is running at ${port}`)
    }
})