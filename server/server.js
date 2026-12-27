const express = require("express");
const cors  = require("cors");
require("dotenv").config()

//database connection 
const pool = require('./config/db');
const authRoutes = require('./routes/authRoutes')
const verifyToken = require("./middleware/authMiddleware");
const readingRoutes = require("./routes/readingRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express()

//middleware
app.use(cors())
app.use(express.json())
app.use("/api/auth" , authRoutes)
app.use("/api/readings", readingRoutes);
app.use("/api/reports", reportRoutes);


//test api
app.get('/' ,(req , res) => {
    res.send('Sweety Api is running')
})

app.get("/api/protected", verifyToken, (req, res) => {
    res.status(200).json({
        message: "You are authenticated!",
        userId: req.user.userId
    });
});

//test database Api

app.get('/test-db' , async(req,res) =>{
    try{
        const result = await pool.query("SELECT NOW()");

        res.status(200).json({
            message : "Database connected",
            time : result.rows[0].now
        })
    }catch(error){
        console.log(error.message);

        res.status(500).json({
            message : "Database connection Failed"
        })
    }
})

//start server

const PORT =  process.env.PORT || 5000

app.listen(PORT,() =>{
    console.log(`server running on port ${PORT}`)
})