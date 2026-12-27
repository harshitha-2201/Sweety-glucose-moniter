const pool = require('../config/db');
const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken");

//register a new user 

const registerUser = async(req , res) =>{
    try{
        const {name , email , password} = req.body

        //validate required fields
        if(!name || !email ||!password){
            return res.status(400).json({
                message : "All fileds are required"
            })
        }

        // check wheather email exist or not 

        const existUser = await pool.query(
            "sELECT id FROM users WHERE LOWER(email) = LOWER($1)", [email.trim()]
        )

        if(existUser.rows.length >0){
            return res.status(409).json({
                message : "email already registered"
            })
        }

        //hash the password 

        const hashedPassword = await bcrypt.hash(password , 10);

        //save user in postgreSQL

        const result = await pool.query(
         `INSERT INTO users (name, email, password_hash)
             VALUES ($1, $2, $3)
             RETURNING id, name, email, created_at`,
            [name.trim(), email.trim(), hashedPassword]

        );
        console.log("INSERT RESULT:", result);

        res.status(201).json({
            message : "User registered sucessfullly",
            user : result.rows[0]
        })
    }catch (error) {
    console.error("Registration Error:", error);

    res.status(500).json({
        message: error.message
    });
}
}

//login an existing user 

const loginUser = async(req,res) =>{
    try{
        const {email , password} = req.body;

        //validate required fileds

        if(!email || !password){
            return res.status(400).json({
                message : "Email and password are required"
            });
        }

        // find user by email

        const result = await pool.query(
            "SELECT * FROM users WHERE LOWER(email) = LOWER($1)",
            [email.trim()]
        );

        if(result.rows.length === 0){
            return res.status(401).json({
                message : "Invalid email or password"
            })
        }

        const user = result.rows[0]

        //compare enterd password and hashed password

       const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        //generate jwt token

        const token = jwt.sign(
            {
                userId : user.id
            },
            process.env.JWT_SECRET,
            {
                expiresIn : "1D"
            }
        )
        // send successful response
        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    }catch (error) {
        console.error("Login Error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }

}

module.exports = {registerUser , loginUser }