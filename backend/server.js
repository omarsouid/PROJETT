const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", 
    database: "gestion_stages_formations"
});

db.connect((err) => {
    if (err) console.error("❌ MySQL Error:", err.message);
    else console.log("✅ Connexion réussie !");
});

// --- 1. Register ---
app.post("/register", (req, res) => {
    const { nom, prenom, email, password } = req.body;
    // زدت حقل 'statut' بقيمة افتراضية 'En attente'
    const sql = "INSERT INTO stagiaire (nom, prenom, email, password, statut) VALUES (?, ?, ?, ?, 'En attente')";
    db.query(sql, [nom, prenom, email, password], (err) => {
        if (err) return res.status(500).json({ Status: "Error", Message: err.code === 'ER_DUP_ENTRY' ? "Email déjà utilisé" : "Erreur serveur" });
        return res.json({ Status: "Success" });
    });
});

// --- 2. Login ---
app.post("/login", (req, res) => {
    const { email, password } = req.body;
    db.query("SELECT * FROM stagiaire WHERE email = ? AND password = ?", [email, password], (err, data) => {
        if (data.length > 0) return res.json({ Status: "Success", role: 'student', user: data[0] });
        db.query("SELECT * FROM employe WHERE email = ? AND password = ?", [email, password], (err, admin) => {
            if (admin.length > 0) return res.json({ Status: "Success", role: 'admin', user: admin[0] });
            return res.json({ Status: "Error", Message: "Email ou mot de passe incorrect" });
        });
    });
});

// --- 3. Dashboard: Get All Requests ---
app.get("/all-requests", (req, res) => {
    const sql = "SELECT * FROM stagiaire"; // تأكد إنو الجدول اسمه stagiaire
    console.log(`jjjjjjjjjjj`)
    db.query(sql, (err, data) => {
        if (err) return res.status(500).json(err);
        return res.json(data);
    });
});

// --- 4. Dashboard: Update Status ---
app.put("/update-status/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const sql = "UPDATE stagiaire SET statut = ? WHERE id = ?";
    db.query(sql, [status, id], (err) => {
        if (err) return res.json({ Status: "Error" });
        return res.json({ Status: "Success" });
    });
});

// --- 5. Dashboard: Delete ---
app.delete("/delete-request/:id", (req, res) => {
    const sql = "DELETE FROM stagiaire WHERE id = ?";
    db.query(sql, [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        return res.json({ Status: "Success" });
    });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));