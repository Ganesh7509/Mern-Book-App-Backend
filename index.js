require("dotenv").config();
const express = require("express");
const cors = require("cors");
const databaseConnection = require("./database.js");
const bookRoutes = require("./routes/book.routes");

const app = express();
app.use(express.json());
app.use(cors());

// DB connect
databaseConnection();

// routes
app.use("/", bookRoutes);

app.listen(process.env.PORT || 5000, () => {
  console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
});

