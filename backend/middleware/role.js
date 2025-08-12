// middleware/role.js

const roleMiddleware = (rolesAllowed) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).send("Not authenticated");
    }

    if (!rolesAllowed.includes(req.user.role)) {
      return res.status(403).send("Access denied: insufficient permissions");
    }

    if (req.user.role === "owner" && !req.user.isApproved) {
      return res.status(403).send("Owner account not approved");
    }

    next();
  };
};

module.exports = roleMiddleware;
