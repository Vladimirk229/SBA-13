const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./db/connection");
const productRoutes = require("./routes/productRoutes");

dotenv.config();
const app = express();

app.use(express.json());

connectDB();

const port = process.env.port;
app.use("/api/products", productRoutes);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/api/products`);
});
