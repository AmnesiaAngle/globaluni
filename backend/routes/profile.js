const express = require("express");
const router = express.Router();
const db = require("../db");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Multer storage for avatars
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = "./uploads/avatars";
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `avatar_${req.body.user_id}${ext}`);
    },
});

const upload = multer({ storage });

// GET profile
router.get("/:user_id", (req, res) => {
    db.query(
        "SELECT * FROM user_profiles WHERE user_id = ?",
        [req.params.user_id],
        (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: err });
            }
            res.json({ profile: results[0] || null });
        }
    );
});

// Create/update profile
router.post("/", (req, res) => {
    const { user_id, study_country, field_of_study, education_level, avatar } =
        req.body;

    db.query(
        "SELECT * FROM user_profiles WHERE user_id = ?",
        [user_id],
        (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: err });
            }

            if (results.length > 0) {
                db.query(
                    "UPDATE user_profiles SET study_country=?, field_of_study=?, education_level=?, profile_picture=? WHERE user_id=?",
                    [study_country, field_of_study, education_level, avatar || results[0].profile_picture || "", user_id],
                    (err) => {
                        if (err) {
                            console.error(err);
                            return res.status(500).json({ error: err });
                        }
                        res.json({ success: true });
                    }
                );
            } else {
                db.query(
                    "INSERT INTO user_profiles (user_id, study_country, field_of_study, education_level, profile_picture) VALUES (?,?,?,?,?)",
                    [user_id, study_country, field_of_study, education_level, avatar || ""],
                    (err) => {
                        if (err) {
                            console.error(err);
                            return res.status(500).json({ error: err });
                        }
                        res.json({ success: true });
                    }
                );
            }
        }
    );
});

// Upload avatar
router.post("/upload-avatar", upload.single("avatar"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const avatarPath = `${req.protocol}://${req.get("host")}/uploads/avatars/${req.file.filename}`;

    db.query(
        "UPDATE user_profiles SET profile_picture=? WHERE user_id=?",
        [avatarPath, req.body.user_id],
        (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: err });
            }
            res.json({ success: true, avatar: avatarPath });
        }
    );
});

module.exports = router;