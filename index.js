const express = require("express");
const dotenv = require("dotenv");
// dotenv is used to load environment variables from a .env file into process.env. This helps you keep sensitive data (like passwords, API keys, DB URIs) outside your code.

const userRoutes = require("./routes/userRoutes");
const connectDB = require("./config/database");
const app = express();

dotenv.config();
// This loads all variables from your .env file into process.env.

const PORT = process.env.PORT || 5000;
// process is a global object in Node.js. process.env is just a property of process. It’s an object that holds all the environment variables of your system.

connectDB();
app.use(express.json());

app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  console.log("Server started");
});
