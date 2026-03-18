import jwt from "jsonwebtoken";

export const authorize = (role) => {
  return (req, res, next) => {
    try {
      if (req.user.role !== role) {
        return res.status(400).json({ message: "Unauthorized" });
      }
      next();
    } catch (err) {
      return res.status(400).json({ message: "Invalid token" });
    }
  };
};
