const express = require("express");
const database = require("../config/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const verifyToken = require("../middlewares/verifyToken");

const router = express.Router();

router.post("/register", (req, res) => {
  const { username, email, password, role } = req.body;

  const SQL =
    "INSERT INTO login (username, email, password, role) VALUES (?,?,?,?)";

  bcrypt.hash(password, 10, (err, hash) => {
    if (err) {
      console.log(err);
      return res.send({ message: "hashing password error!", status: false });
    }
    database.query(SQL, [username, email, hash, role], (err, data) => {
      if (err) {
        console.log(err);
        return res.send({ message: "query database error!", status: false });
      }
      return res.send({ message: "successfully register", status: true });
    });
  });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const checkSQL = "SELECT * FROM login WHERE email = ?";
  database.query(checkSQL, [email], (err, data) => {
    if (err) {
      console.log(err);
      return res.send({ message: "Email doesn't exist!", status: false });
    }

    const results = data[0];

    if (data.length > 0) {
      bcrypt.compare(password, results.password, (err, result) => {
        if (err) {
          console.log(err);
          return res.send({ message: "Incorrect password!", status: false });
        }
        if (result) {
          const username = data[0].username;
          const email = data[0].email;
          const userId = data[0].id;
          const role = data[0].role;

          database.query(
            `INSERT INTO login_records (username, email, role) VALUES (?,?,?)`,
            [username, email, role],
          );

          const token = jwt.sign(
            { id: userId, username: username, role: role },
            process.env.SECRET_KEY,
            {
              expiresIn: "1h",
            },
          );
          res.cookie("Bearer", token);
          return res.send({
            status: "Success",
            token,
            role,
            message: "Logged in successfully",
          });
        } else {
          console.log(result);
          return res.send({ Error: "Incorrect password" });
        }
      });
    } else {
      return res.send({ message: "Email doesn't exist!", status: false });
    }
  });
});

router.get("/logout", (req, res) => {
  res.clearCookie("Bearer");
  return res.send({ message: "Success", status: true });
});

router.get("/me", verifyToken, (req, res) => {
  return res.send({
    loggedIn: true,
    role: req.user.role,
    username: req.user.username,
  });
});

module.exports = router;
