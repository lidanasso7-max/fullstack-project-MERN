import userModel from "../models/userModel.js";
import mongoose from "mongoose";
import { createCartItemKey, isValidVariant } from "../utils/cartItemKey.js";

const addToCart = async (req, res) => {
  try {
    const { id: itemId } = req.body;
    const quantity = Number(req.body.quantity ?? 1);
    const color = req.body.color ?? "";
    const size = req.body.size ?? "";
    if (
      !mongoose.isValidObjectId(itemId) ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 99 ||
      typeof color !== "string" ||
      typeof size !== "string" ||
      !isValidVariant(color, size)
    ) {
      return res.status(400).json({ success: false, message: "Invalid cart item" });
    }
    const cartItemKey = createCartItemKey(itemId, color, size);

    const user = await userModel.findById(req.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const cartData = { ...(user.cartData || {}) };
    cartData[cartItemKey] = Number(cartData[cartItemKey] || 0) + quantity;
    if (cartData[cartItemKey] > 99) {
      return res.status(400).json({ success: false, message: "Cart quantity cannot exceed 99" });
    }
    user.cartData = cartData;
    await user.save();

    return res.json({ success: true, message: "Item added to your cart.", cartData });
  } catch (err) {
    console.error("Failed to add item to cart:", err);
    return res.status(500).json({ success: false, message: "Unable to update cart" });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { id: itemId } = req.body;
    const color = req.body.color ?? "";
    const size = req.body.size ?? "";
    if (
      !mongoose.isValidObjectId(itemId) ||
      typeof color !== "string" ||
      typeof size !== "string" ||
      !isValidVariant(color, size)
    ) {
      return res.status(400).json({ success: false, message: "Cart item is required" });
    }
    const cartItemKey = createCartItemKey(itemId, color, size);

    const user = await userModel.findById(req.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const cartData = { ...(user.cartData || {}) };
    if (req.body.removeAll === true || cartData[cartItemKey] <= 1) {
      delete cartData[cartItemKey];
    } else if (cartData[cartItemKey]) {
      cartData[cartItemKey] -= 1;
    }

    user.cartData = cartData;
    await user.save();
    return res.json({ success: true, message: "Item removed from your cart.", cartData });
  } catch (err) {
    console.error("Failed to remove item from cart:", err);
    return res.status(500).json({ success: false, message: "Unable to update cart" });
  }
};

const getCart = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    return res.json({ success: true, cartData: user.cartData || {} });
  } catch (err) {
    console.error("Failed to load cart:", err);
    return res.status(500).json({ success: false, message: "Unable to load cart" });
  }
};

const clearCart = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.cartData = {};
    await user.save();
    return res.json({ success: true, message: "Cart cleared successfully.", cartData: {} });
  } catch (err) {
    console.error("Failed to clear cart:", err);
    return res.status(500).json({ success: false, message: "Unable to clear cart" });
  }
};

export { addToCart, removeFromCart, getCart, clearCart };
