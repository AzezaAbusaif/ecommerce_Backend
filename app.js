const express = require("express");
const cors = require("cors");
const app = express();
const userRoutes=require("./routes/usersRoutes")
const categoriesRoutes=require("./routes/categoriesRoutes");
const productsRoutes=require("./routes/productsRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/categories",categoriesRoutes);
app.get("/", (req, res) => {
 res.status(200).json({
 success: true,
 message: "E-commerce API is running"
 });

});


app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});


app.use((error, req, res, next) => {
  console.error("Global Error:", error);
  res.status(error.status || 500).json({
    success: false,
    message: error.message || "Internal server error"
  });
});
module.exports = app;