const express = require("express");
const cors = require("cors");
const { prisma } = require("./prisma.js");

const app = express();
app.use(express.json());
app.use(cors());

// Route: Health check (useful to confirm the server is up without touching the DB)
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Route: Get all products
app.get("/select", async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json({ message: "success", products });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching products" });
  }
});

// Route: Add a new registration
app.post("/registerApi", async (req, res) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  const phone = typeof req.body?.phone === "string" ? req.body.phone.trim() : "";

  if (!name || !email || !phone) {
    return res.status(400).json({ message: "name, email and phone are required" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Invalid email address" });
  }

  try {
    await prisma.User.create({
      data: { name, email, phone },
    });
    res.status(201).json({ message: "success" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding registration" });
  }
});

// Route: Add a new product
// app.post("/addProduct", async (req, res) => {
//   const { name, description, price } = req.body;
//   const priceValue = parseFloat(price);
//   if (isNaN(priceValue)) {
//     return res.status(400).json({ message: "Invalid price value" });
//   }
//   try {
//     await prisma.product.create({
//       data: { name, description, price: priceValue },
//     });
//     res.json({ message: "success" });
//   } catch (error) {
//     res.status(500).json({ message: "Error adding product", error });
//     console.error(error);
//   }
// });

//  Route: Delete a product
// app.delete("/delete", async (req, res) => {
//   const { id } = req.body;
//   try {
//     await prisma.product.delete({
//       where: { id: String(id) }, // Cast ID to string for MongoDB
//     });
//     res.json({ message: "success" });
//   } catch (error) {
//     res.status(500).json({ message: "Error deleting product", error });
//     console.error(error);
//   }
// });

// Unknown routes return JSON instead of Express's default HTML page
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Start server
const PORT = process.env.PORT || 3999;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
