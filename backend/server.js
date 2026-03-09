const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "inventory_user",
  host: "inventory-db",
  database: "inventory_db",
  password: "inventory_pass",
  port: 5432,
});

app.get("/products", async (req, res) => {
  console.log("GET /products request received");

  try {
    const result = await pool.query("SELECT * FROM products");
    console.log("DB result:", result.rows);

    res.json(result.rows);
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).send("Database error");
  }
});

app.post("/products", async (req, res) => {
  const { name, quantity, price } = req.body;

  try {
    await pool.query(
      "INSERT INTO products (name, quantity, price) VALUES ($1,$2,$3)",
      [name, quantity, price]
    );

    res.json({ message: "Product added successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

app.listen(3001, () => {
  console.log("Backend running on port 3001");
});