const express = require("express");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const db = require("../db");
const sendVerificationEmail = require("../utils/sendEmail");

const router = express.Router();



router.post("/register", async (req, res) => {
    const { name, email, password, country } = req.body;

    if (!name || !email || !password) {
        return res.json({ error: "All fields required" });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const token = crypto.randomBytes(32).toString("hex");

        const sql =
            "INSERT INTO users (name, email, password, country, verification_token) VALUES (?, ?, ?, ?, ?)";

        db.query(
            sql,
            [name, email, hashedPassword, country, token],
            async (err, result) => {
                if (err) {
                    if (err.code === "ER_DUP_ENTRY") {
                        return res.json({ error: "Email already exists" });
                    }

                    return res.json({ error: "Database error" });
                }

                try {
                    await sendVerificationEmail(email, token);
                } catch {
                    return res.json({ error: "Failed to send verification email" });
                }

                res.json({
                    success: true,
                    message: "Account created. Please check your email to verify.",
                });
            }
        );
    } catch {
        res.json({ error: "Server error" });
    }
});


router.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, results) => {
        if (err) return res.json({ error: "Database error" });

        if (results.length === 0) {
            return res.json({ error: "Invalid email or password" });
        }

        const user = results[0];

        if (!user.is_verified) {
            return res.json({
                error: "Please verify your email before logging in",
            });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.json({ error: "Invalid email or password" });
        }

        res.json({
            success: true,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        });
    });
});


router.get("/verify/:token", (req, res) => {
    const token = req.params.token;

    const sql =
        "UPDATE users SET is_verified = TRUE, verification_token = NULL WHERE verification_token = ?";

    db.query(sql, [token], (err, result) => {
        if (err) return res.send("Verification failed");

        if (result.affectedRows === 0) {
            return res.send("Invalid or expired token");
        }

        res.send("Email verified successfully 🎉 You can now login.");
    });
});

module.exports = router;