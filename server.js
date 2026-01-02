const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend images
app.use("/images", express.static(path.join(__dirname, "../frontend/images")));

const products = [
  { id: 1, name: " Laptop", price: 49999, image: "http://localhost:5000/images/laptop.jpg" },
  { id: 2, name: "Phone", price: 150000, image: "http://localhost:5000/images/phone.jpg" },
  { id: 3, name: "Headphones", price: 6000, image: "http://localhost:5000/images/headphones.jpg" },
  { id: 4, name: "tShirt", price: 599, image: "http://localhost:5000/images/tshirt.jpg" },
  { id: 5, name: "jacket", price: 4999, image: "http://localhost:5000/images/jacket.jpg" },
  { id: 6, name: "jeans", price: 5999, image: "http://localhost:5000/images/jeans.jpg" }
];

let cart = [];

app.get("/products", (req, res) => res.json(products));
app.get("/cart", (req, res) => res.json(cart));

app.post("/cart", (req, res) => {
  const item = products.find(p => p.id === req.body.id);
  if (item) cart.push(item);
  res.json(cart);
});

app.delete("/cart/:index", (req, res) => {
  cart.splice(req.params.index, 1);
  res.json(cart);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});