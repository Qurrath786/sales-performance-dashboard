const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "qurrath143",
    database: "sales_dashboard"
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected...");
});

// KPI - Total Sales
app.get("/api/total-sales", (req, res) => {
    db.query("SELECT SUM(sales) AS total_sales FROM sales", 
    (err, result) => {
        res.json(result);
    });
});

// KPI - Total Profit
app.get("/api/total-profit", (req, res) => {
    db.query("SELECT SUM(profit) AS total_profit FROM sales", 
    (err, result) => {
        res.json(result);
    });
});

// Monthly Sales
app.get("/api/monthly-sales", (req, res) => {
    db.query(`
        SELECT MONTH(order_date) AS month,
        SUM(sales) AS monthly_sales
        FROM sales
        GROUP BY MONTH(order_date)
        ORDER BY month
    `, (err, result) => {
        res.json(result);
    });
});
//total orders
app.get("/api/total-orders", (req, res) => {
    db.query("SELECT COUNT(order_id) AS total_orders FROM sales",
    (err, result) => {
        res.json(result);
    });
});
//Profit Margin (Overall)
app.get("/api/profit-margin", (req, res) => {
    db.query(`
        SELECT 
        (SUM(profit)/SUM(sales))*100 AS profit_margin
        FROM sales
    `, (err, result) => {
        res.json(result);
    });
});
//Sales by Region
app.get("/api/sales-by-region", (req, res) => {
    db.query(`
        SELECT region, SUM(sales) AS total_sales
        FROM sales
        GROUP BY region
    `, (err, result) => {
        res.json(result);
    });
});
//Sales by Category
app.get("/api/sales-by-category", (req, res) => {
    db.query(`
        SELECT category, SUM(sales) AS total_sales
        FROM sales
        GROUP BY category
    `, (err, result) => {
        res.json(result);
    });
});
//Top 10 Products by Profit
app.get("/api/top-products", (req, res) => {
    db.query(`
        SELECT product_name, SUM(profit) AS total_profit
        FROM sales
        GROUP BY product_name
        ORDER BY total_profit DESC
        LIMIT 10
    `, (err, result) => {
        res.json(result);
    });
});


app.use(express.static("public"));

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
