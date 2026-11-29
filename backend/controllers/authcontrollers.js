const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const register = async (req, res) => {
    const { name, email, phone, password } = req.body;

    
    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Name, email and password are required"
        });
    }

    try {
       
        const [existingUsers] = await db.execute(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        
        if (existingUsers.length > 0) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        
        const hashedPassword = await bcrypt.hash(password, 10);

        
        const sql = `
            INSERT INTO users 
            (name, email, phone, password)
            VALUES (?, ?, ?, ?)
        `;

        await db.execute(sql, [name, email, phone || null, hashedPassword]);

        return res.status(201).json({
            message: "Registration successful"
        });

    } catch (error) {
        console.error("Register Error:", error);

        return res.status(500).json({
            message: "Server error during registration"
        });
    }
};



const login = async (req, res) => {
    const { email, password } = req.body;

    
    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    try {
        
        const [results] = await db.execute(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (results.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = results[0];

        
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        
        const secret = process.env.JWT_SECRET || "grocery_secret_key_2026";
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            secret,
            {
                expiresIn: "1d"
            }
        );

        
        return res.status(200).json({
            message: "Login successful",
            token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Server error during login"
        });
    }
};



module.exports = {
    register,
    login
};