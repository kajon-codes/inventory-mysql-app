const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",      // change if needed
  password: "",      // add your MySQL password
  database: "inventory_db"
});

connection.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL:", err);
    return;
  }
  console.log("Connected to MySQL database");
});

module.exports = connection;
