
const express = require('express');
 const app= express();

 const userRoutes= require('./routes/studentRoutes');

 app.use(express.json());

 app.use(userRoutes);


 app.listen(3000,()=>{
    console.log("Server is running");
 })