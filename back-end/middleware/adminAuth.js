import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

const adminAuth = async (req, res, next) => {
  const { token } = req.headers;
  if (!token) {
    return res.status(401).json({ success: false, message: "Please sign in as an administrator." });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (typeof decoded === "string" || !decoded.id) {
      return res.status(401).json({ success: false, message: "Your session is invalid. Please sign in again." });
    }
  } catch (err) {
    return res.status(401).json({ success: false, message: "Your session is invalid or expired. Please sign in again." });
  }

  try {
    const user = await userModel.findById(decoded.id).select("role");
    if (!user || user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Administrator access is required." });
    }

    req.userId = user._id.toString();
    return next();
  } catch (err) {
    console.error("Failed to verify administrator access:", err);
    return res.status(500).json({ success: false, message: "Unable to verify administrator access." });
  }
};

export default adminAuth;
