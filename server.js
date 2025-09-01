const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const products = [
  { id: 1, name: "Bottle", price: 250 },
  { id: 2, name: "Bag", price: 500 },
  { id: 3, name: "Laptop", price: 50000 },
  { id: 4, name: "Phone", price: 20000 },
  { id: 5, name: "Headphones", price: 3000 },
  { id: 6, name: "Shoes", price: 1200 }
];
app.get("/products", (req, res) => {
  res.json(products);
});
app.post("/cart", (req, res) => {
  const { productId, quantity } = req.body;
  const product = products.find(p => p.id === productId);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const totalPrice = product.price * quantity;
  res.json({ productId, quantity, totalPrice });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
