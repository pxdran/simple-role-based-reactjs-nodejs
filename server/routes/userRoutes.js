const express = require("express");
const verifyToken = require("../middlewares/verifyToken");
const authorizeRoles = require("../middlewares/roleMiddlewares");
const router = express.Router();
const database = require("../config/database");

router.get("/admin", verifyToken, authorizeRoles("admin"), (req, res) => {
  database.query(
    "SELECT * FROM login_records ORDER BY logged_in_at DESC",
    (err, data) => {
      res.send({ message: "Welcome admin!", logs: data || [] });
    },
  );
});

router.get(
  "/user",
  verifyToken,
  authorizeRoles("user", "admin"),
  (req, res) => {
    res.send({ message: "Welcome user!" });
  },
);

router.get(
  "/guest",
  verifyToken,
  authorizeRoles("guest", "user", "admin"),
  (req, res) => {
    res.send({ message: "Welcome guest!" });
  },
);

module.exports = router;
