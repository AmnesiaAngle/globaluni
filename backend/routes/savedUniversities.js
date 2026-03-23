const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all saved universities for a user
router.get("/user/:user_id", (req, res) => {
    db.query(
        "SELECT * FROM saved_universities WHERE user_id=?",
        [req.params.user_id],
        (err, results) => {
            if (err) {
                console.error("DB error fetching saved:", err);
                return res.status(500).json({ error: err.message });
            }
            res.json(results);
        }
    );
});

// Check if a university is saved
router.get("/check/:user_id/:name", (req, res) => {
    const { user_id, name } = req.params;
    db.query(
        "SELECT * FROM saved_universities WHERE user_id=? AND name=?",
        [user_id, name],
        (err, results) => {
            if (err) {
                console.error("DB error checking saved:", err);
                return res.status(500).json({ error: err.message });
            }
            res.json({ saved: results.length > 0 });
        }
    );
});

// Save a university
router.post("/", (req, res) => {
    const { user_id, name, city, country, image } = req.body;

    if (!user_id || !name) {
        return res.status(400).json({ error: "user_id and name are required" });
    }

    db.query(
        "INSERT INTO saved_universities (user_id, name, city, country, image) VALUES (?,?,?,?,?)",
        [user_id, name, city || "", country || "", image || ""],
        (err) => {
            if (err) {
                console.error("DB error saving university:", err);
                return res.status(500).json({ error: err.message });
            }
            res.json({ success: true });
        }
    );
});

// Remove a saved university
router.post("/remove", (req, res) => {
    const { user_id, name } = req.body;

    if (!user_id || !name) {
        return res.status(400).json({ error: "user_id and name are required" });
    }

    db.query(
        "DELETE FROM saved_universities WHERE user_id=? AND name=?",
        [user_id, name],
        (err) => {
            if (err) {
                console.error("DB error removing university:", err);
                return res.status(500).json({ error: err.message });
            }
            res.json({ success: true });
        }
    );
});

module.exports = router;