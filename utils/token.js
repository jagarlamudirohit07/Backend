import jwt from "jsonwebtoken";

// Hardcoded secret (for testing/development only)
const SECRET_KEY = "mySuperSecretKey123";

export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, SECRET_KEY, { expiresIn: "1d" });
};