const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const app = express();

// أهم سطر باش الـ React ينجم يكلم الـ Node
app.use(cors());
app.use(express.json());

// الربط مع قاعدة البيانات اللي بعثتها
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", // العادة في XAMPP تكون فارغة
    database: "gestion_stages_formations"
});

db.connect((err) => {
    if (err) {
        console.error("خطأ في الربط مع MySQL:", err);
    } else {
        console.log("تم الاتصال بقاعدة البيانات بنجاح !");
    }
});

// Route الـ Login اللي يفرق بين الـ Admin والطالب
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    // 1. نلوجوا في جدول الموظفين (Admin/Encadrant)
    const queryEmp = "SELECT * FROM employe WHERE email = ? AND password = ?";
    db.query(queryEmp, [email, password], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        
        if (results.length > 0) {
            return res.json({ 
                role: results[0].role, 
                name: results[0].nom,
                token: "fake-jwt-token" 
            });
        }

        // 2. إذا مالقاش، يلوج في جدول الطلبة
        const queryStag = "SELECT * FROM stagiaire WHERE email = ? AND password = ?";
        db.query(queryStag, [email, password], (err, results) => {
            if (err) return res.status(500).json({ error: err });
            
            if (results.length > 0) {
                return res.json({ 
                    role: 'student', 
                    name: results[0].nom,
                    token: "fake-jwt-token" 
                });
            }
            
            res.status(401).json({ error: "Email ou mot de passe incorrect" });
        });
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});