import User from "../models/user.model.js";
import { generateToken, setTokenCookie, clearTokenCookie } from "../lib/token.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const signup = async (req, res) => {
  const { name, email, password } = req.body || {};

  if (![name, email, password].every((value) => typeof value === "string" && value.trim())) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ message: "Invalid email address" });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters long" });
  }

  const existingUser = await User.findOne({ email: email.trim().toLowerCase() });
  if (existingUser) {
    return res.status(409).json({ message: "An account with this email already exists" });
  }

  const user = await User.create({ name, email, password });

  setTokenCookie(res, generateToken(user._id));
  res.status(201).json({ user });
};

export const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() });
  // Same message for unknown email and wrong password, so attackers can't tell which emails exist
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  setTokenCookie(res, generateToken(user._id));
  res.json({ user });
};

export const logout = async (req, res) => {
  clearTokenCookie(res);
  res.json({ message: "Logged out successfully" });
};

export const getProfile = async (req, res) => {
  res.json({ user: req.user });
};
