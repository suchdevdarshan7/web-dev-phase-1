const express = require('express')
require('dotenv').config()
const app = express()
const cors = require('cors')
const mongoose = require('mongoose')
const userRoutes = require('./routes/users.routes');
app.use(cors())
app.use(express.json())

app.get('/',(req,res)=>{
    res.send("Health Check OK!")
})

app.use('/api/v1/users',userRoutes)

async function connectDB(){
    const DB = process.env.DATABASE.replace(
    '<PASSWORD>',
    process.env.PASSWORD
    );

    console.log(DB)
    try{
        mongoose.connect(DB).then((res)=>{
            console.log("Database has been connected");
        })
    }
    catch(err){
        console.log('Error has occured '+err.message);
    }

}

app.listen(3000,()=>{
    connectDB()
    console.log('The server is running in port 3000')
})