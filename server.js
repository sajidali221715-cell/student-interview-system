import "dotenv/config";
import express from "express";
import cors from "cors";
import prisma from "./config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";

const app = express();
const PORT = 4000;

// ✅ Middlewares
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

// ================= FILE UPLOAD SETUP =================
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ================= TEST ROUTE =================
app.get("/", (req, res) => {
  res.send("API running ✅");
});

// ================= STUDENT CRUD =================

// 👉 CREATE (with resume upload)
app.post("/students", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, age } = req.body;

    const student = await prisma.student.create({
      data: {
        name,
        email,
        age: Number(age),
        resume: req.file ? req.file.filename : null,
      },
    });

    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 👉 READ
app.get("/students", async (req, res) => {
  try {
    const students = await prisma.student.findMany();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 👉 UPDATE
app.put("/students/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    const updated = await prisma.student.update({
      where: { id },
      data: req.body,
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 👉 DELETE
app.delete("/students/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.student.delete({
      where: { id },
    });

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ================= INTERVIEW =================
app.post("/interview", async (req, res) => {
  try {
    const data = await prisma.interview.create({
      data: req.body,
    });

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ================= AUTH =================

// 👉 REGISTER
app.post("/register", async (req, res) => {
  try {
    const hashed = await bcrypt.hash(req.body.password, 10);

    const user = await prisma.user.create({
      data: {
        email: req.body.email,
        password: hashed,
      },
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 👉 LOGIN
app.post("/login", async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { email: req.body.email },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const valid = await bcrypt.compare(req.body.password, user.password);

    if (!valid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user.id }, "SECRET");

    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ================= SERVER =================
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
app.post("/interview", async (req, res) => {
  const data = await prisma.interview.create({
    data: req.body,
  });
  res.json(data);
});
app.get("/students", async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 5;
  const search = req.query.search || "";

  const students = await prisma.student.findMany({
    skip: (page - 1) * limit,
    take: limit,
    where: {
      name: {
        contains: search,
        mode: "insensitive",
      },
    },
  });

  const total = await prisma.student.count();

  res.json({
    data: students,
    totalPages: Math.ceil(total / limit),
  });
});