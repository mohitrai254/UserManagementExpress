const jwt = require("jsonwebtoken");
const User = require("../models/user");

const verify_token = async (req, res, next) => {
  let token = req.header("Authorization");

  if (token) {
    try {
      console.log(token);
      let payload = jwt.verify(token, process.env.JWT_SECRET);
      let user = await User.findById(payload.id);
      req.user = user;
      next();
    } catch {
      res.send("Invalid Token");
    }
  } else {
    res.send("No Access!");
  }
};

module.exports = verify_token;
