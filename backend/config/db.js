
const mysql = require("mysql2/promise");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "grocery_shop_db",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});


db.getConnection()
    .then((connection) => {
        console.log("MySQL Connected Successfully!");
        connection.release();
    })
    .catch((error) => {
        console.log("Database connection failed:", error.message);
    });

module.exports = db;
