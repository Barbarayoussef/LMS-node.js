import { userModel } from "../../models/user.model.js";
import bcrypt from "bcrypt";
import { generateToken } from "../../common/middleware/authinticate.js";

export const Register = async (req, res) => {
  let { name, email, password, role } = req.body;
  console.log(req.body);
  let emailCheck = await userModel.findOne({ email });
  if (emailCheck) {
    return res.status(400).json({ message: "User already exists" });
  }

  let hashedPassword = await bcrypt.hash(password, 10);

  if (role != "teacher") {
    let user = await userModel.create({
      name,
      email,
      password: hashedPassword,
      role,
    });
    return res.status(200).json({ message: "Student registered successfully" });
  }
  let { cardNumber } = req.body;
  if (cardNumber == null || cardNumber.length != 16) {
    return res.status(400).json({ message: "Invalid card number" });
  }
  let user = await userModel.create({
    name,
    email,
    password: hashedPassword,
    role,
    cardNumber,
  });
  return res.status(200).json({ message: "Teacher registered successfully" });
};

export const login = async (req, res) => {
  let { email, password } = req.body;
  let user = await userModel.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  let isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid password" });
  }
  let token = generateToken(user);
  return res.status(200).json({ message: "Login successful", token });
};
