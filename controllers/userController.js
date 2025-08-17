const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
let User = require("../models/user");

let register = async (req, res) => {
  let { name, email, password } = req.body;
  console.log(email, name, password);

  const salt = bcrypt.genSaltSync(10);
  password = bcrypt.hashSync(password, salt);

  let user = new User({ name, email, password });
  await user.save();

  let payload = { id: user.id };
  jwt.sign(
    payload,
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
    (err, token) => {
      if (err) {
        throw err;
      } else {
        res.send(token);
      }
    }
  );
};

let login = async (req, res) => {
  let { inp_email, inp_password } = req.body;

  let user = await User.findOne({ email: inp_email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  let isValidPassword = await bcrypt.compare(inp_password, user.password);

  if (!isValidPassword) {
    res.status(400).json({ message: "Incorrect password" });
  } else {
    let payload = { id: user.id };
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
      (err, token) => {
        if (err) {
          throw err;
        } else {
          res.send(token);
        }
      }
    );
  }
};

let profile = async (req, res) => {
  res.status(200).send("This is the profile page");
};

let transaction = async (req, res) => {
  res.status(200).send("This is the transaction page");
};

let wishlist = async (req, res) => {
  res.status(200).send("This is the wishlist page");
};

module.exports = {
  login,
  register,
  profile,
  transaction,
  wishlist,
};
