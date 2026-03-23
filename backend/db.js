const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "if0_41461270",
    password: "DZOoy0MsNuXvr",
    database: "globaluni",
});

db.connect((err) => {
    if (err) console.error("Database connection failed:", err);
    else console.log("MySQL connected");
});

module.exports = db;
