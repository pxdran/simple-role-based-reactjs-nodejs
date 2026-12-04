const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.send({ message: "Access denied!" });
    }
    next();
  };
};

module.exports = authorizeRoles;
