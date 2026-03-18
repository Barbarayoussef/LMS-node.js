import { userModel } from "../../models/user.model.js";

export const getAllUsers = async (req, res) => {
  let users = await userModel.find();
  if (users.length === 0) {
    return res.status(400).json({ message: "No users found" });
  }
  return res.status(200).json({ message: "Users found", users });
};

export const getUserById = async (req, res) => {
  let { id } = req.params;
  let user = await userModel.findById(id);
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  return res.status(200).json({ message: "User found", user });
};

export const banUser = async (req, res) => {
  let { id } = req.params;
  let user = await userModel.findById(id);
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  if (user.isActive) {
    user.isActive = false;
    await user.save();
    return res.status(200).json({ message: "User banned successfully" });
  } else {
    return res.status(400).json({ message: "User already banned" });
  }
};

export const unbanUser = async (req, res) => {
  let { id } = req.params;
  let user = await userModel.findById(id);
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  if (!user.isActive) {
    user.isActive = true;
    await user.save();
    return res.status(200).json({ message: "User unbanned successfully" });
  } else {
    return res.status(400).json({ message: "User already unbanned" });
  }
};

export const deleteUser = async (req, res) => {
  let { id } = req.params;
  let user = await userModel.findById(id);
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }
  await userModel.findByIdAndDelete(id);
  return res.status(200).json({ message: "User deleted successfully" });
};
