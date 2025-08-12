const approvalMiddleware = (req, res, next) => {
  if (req.user.role === "owner" && !req.user.isApproved) {
    return res.status(403).send("Owner account not approved");
  }
  next();
};

module.exports = approvalMiddleware;
