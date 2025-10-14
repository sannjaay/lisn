const express = require('express')
const router = express.Router();
const mysql = require('mysql2')
const bcrypt = require('bcrypt')
const db = mysql.createConnection({
  host: "localhost",
  user: "root",          
  password: "sanju@123S",  
  database: "hackathon_db"
});
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL!");
});
router.post('/signup',async(req,res)=>{
    const {name,email,password} = req.body;
    try{
        const hashedPassword = await bcrypt.hash(password,10);
         db.query(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            [name, email, hashedPassword],
            (err, result) => {
                if (err) {
                console.error("Insert error:", err);
                return res.status(500).json({ error: "Database error" });
                }
                res.json({ message: "✅ User registered!", userId: result.insertId });
            }
         );
    }
    catch(err){
        res.status(500).json({ error: "Error hashing password" });
    }
})
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ?",[email],async (err, results) =>{
    if (err) {
      console.error("Query error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    if (results.length === 0) {
      return res.status(401).json({ error: "User not found" });
    }
    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json({ message: "✅ Login successful!", userId: user.id });
  });
});
module.exports = router;