const express = require('express');
const UserRoutes = require('./Routes/UserRoute')
const app = express();
const cors = require('cors')
const mysql = require('mysql2')
app.use(express.json())
app.use(cors());
app.use('/user',UserRoutes);
app.listen(3000,()=>{
    console.log(`server is running on ${3000}`);
})