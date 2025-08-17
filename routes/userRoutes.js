const express = require("express");
const verify_token = require("../middlewares/verification");

// Router
// It's a built-in Express method that creates a new router object
// This router object works like a mini Express app—it can have its own routes, middleware, and logic.
// You can use it to group related routes together (good for cleaner code).
// Why use it?
// If you have all routes in server.js (or app.js), it gets messy.
// Using Router: You can create separate route files, e.g., userRoutes.js, postRoutes.js.
// You can then attach them to the main app using app.use().
const router = express.Router();
const {
  login,
  register,
  profile,
  transaction,
  wishlist,
} = require("../controllers/userController");

router.post("/register", register);
// register is a callback function (also called a route handler).
router.get("/login", login);

router.get("/profile", verify_token, profile);
router.get("/transaction", verify_token, transaction);
router.get("/wishlist", verify_token, wishlist);

module.exports = router;
