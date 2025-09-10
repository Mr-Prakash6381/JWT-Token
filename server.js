const express=require('express')
const bodyParser=require('body-parser')
const jwt=require('jsonwebtoken')
const cars=require('./cars.json')
const users=require('./users.json')
const PORT=3005
const app=express()
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:false}))

app.listen(PORT,()=>console.log("Server Listening PORT : ",PORT))


app.get('/',(req,res)=>{
    res.status(200).json({Message:"Welcome to Jwt-Token server"})
})