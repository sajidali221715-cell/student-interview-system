import express from "express";

const app = express();

// Middleware
app.use(express.json());

// Route
app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

// Server start
app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});