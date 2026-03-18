import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  try {
    const { authorization } = req.headers;
    let [bearer, token] = authorization.split(" ");
    let signature = "";
    switch (bearer) {
      case "teacher":
        signature = "platformTeacher";
        break;
      case "student":
        signature = "platformStudent";
        break;
      case "admin":
        signature = "platformAdmin";
        break;
    }
    let decode = jwt.verify(token, signature);
    req.user = decode;
    next();
  } catch (err) {
    return res.status(400).json({ message: "Invalid token" });
  }
};
export const generateToken = (user) => {
  let signature = "";
  switch (user.role) {
    case "teacher":
      signature = "platformTeacher";
      break;
    case "student":
      signature = "platformStudent";
      break;
    case "admin":
      signature = "platformAdmin";
      break;
  }
  let token = jwt.sign({ id: user._id, role: user.role }, signature, {
    expiresIn: "7d",
  });
  return { token };
};
