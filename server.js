const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ⭐ Serve static images
app.use("/images", express.static("public/images"));

/* ---------------- HOME ROUTE ---------------- */
app.get("/", (req, res) => {
  res.send("E-Commerce Backend is Running 🚀");
});

/* ---------------- USERS ---------------- */
let users = [];

/* ---------------- PRODUCTS ---------------- */
let products = [
  {
    id: 1,
    name: "Smart Phone",
    category: "Electronics",
    ageGroup: "18-35",
    price: 499,
    image: "http://localhost:3000/images/phone.jpg"
  },
  {
    id: 2,
    name: "Laptop",
    category: "Electronics",
    ageGroup: "18-35",
    price: 999,
    image: "http://localhost:3000/images/laptop.jpg"
  },
  {
    id: 3,
    name: "Kids T-Shirt",
    category: "Fashion",
    ageGroup: "5-12",
    price: 19,
    image: "http://localhost:3000/images/kids-tshirt.jpg"
  },
  {
    id: 4,
    name: "Jeans",
    category: "Fashion",
    ageGroup: "18-35",
    price: 49,
    image: "http://localhost:3000/images/jeans.jpg"
  },
  {
    id: 5,
    name: "Jacket",
    category: "Fashion",
    ageGroup: "35+",
    price: 79,
    image: "http://localhost:3000/images/jacket.jpg"
  },
  {
    id: 6,
    name: "Headphones",
    category: "Electronics",
    ageGroup: "18-35",
    price: 199,
    image: "http://localhost:3000/images/headphones.jpg"
  }
];

/* ---------------- REGISTER ---------------- */
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.json({ success: false, message: "All fields required" });
  }
  if (users.find(u => u.email === email)) {
    return res.json({ success: false, message: "User already exists" });
  }
  users.push({ id: users.length + 1, name, email, password });
  res.json({ success: true });
});

/* ---------------- LOGIN ---------------- */
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.json({ success: false, message: "Invalid credentials" });
  }
  res.json({ success: true, user });
});

/* ---------------- GET PRODUCTS ---------------- */
app.get("/products", (req, res) => {
  const { category, ageGroup } = req.query;
  let filtered = products;
  if (category) filtered = filtered.filter(p => p.category === category);
  if (ageGroup) filtered = filtered.filter(p => p.ageGroup === ageGroup);
  res.json(filtered);
});

/* ---------------- SERVER START ---------------- */
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});