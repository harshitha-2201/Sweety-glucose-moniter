const {Pool} = require("pg")
require("dotenv").config()

const pool = new Pool({
     host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

//check db connnection

pool.connect()
   .then(client => {
    console.log("PS Connected succesfully")
    client.release()
   })
   .catch(error =>{
    console.log("Database connection Failed :", error.message)
   });

   module.exports = pool