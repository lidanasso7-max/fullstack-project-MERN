import mongoose from "mongoose";
import orderModel from "../models/orderModel.js";
import productModel from "../models/productModel.js";
import userModel from "../models/userModel.js";
import notificationsModel from "../models/notificationsModel.js";
import { Stripe } from "stripe";
import { createCartItemKey, isValidVariant } from "../utils/cartItemKey.js";

const SHIPPING_FEE_CENTS = 200;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;

const getStripeClient = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY);
};

const placeOrder = async (req, res) => {
  let order;

  try {
    const { items, address } = req.body;
    if (
      !Array.isArray(items) ||
      items.length === 0 ||
      !isNonEmptyString(address?.name) ||
      !isNonEmptyString(address?.address) ||
      !isNonEmptyString(address?.city) ||
      !isNonEmptyString(address?.phone)
    ) {
      return res.status(400).json({ success: false, message: "Add at least one item and complete all shipping details." });
    }

    const orderLines = new Map();
    const productIds = new Set();
    for (const item of items) {
      if (!item || typeof item !== "object") {
        return res.status(400).json({ success: false, message: "One or more cart items are invalid." });
      }
      const productId = String(item._id || item.id || "");
      const quantity = Number(item.quantity);
      const color = item.color ?? "";
      const size = item.size ?? "";
      if (
        !mongoose.isValidObjectId(productId) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 99 ||
        typeof color !== "string" ||
        typeof size !== "string" ||
        !isValidVariant(color, size)
      ) {
        return res.status(400).json({ success: false, message: "One or more cart items are invalid." });
      }
      const cartItemKey = createCartItemKey(productId, color, size);
      const nextQuantity = (orderLines.get(cartItemKey)?.quantity || 0) + quantity;
      if (nextQuantity > 99) {
        return res.status(400).json({ success: false, message: "Cart quantity cannot exceed 99 items per variant." });
      }
      orderLines.set(cartItemKey, { productId, color, size, quantity: nextQuantity });
      productIds.add(productId);
    }

    const products = await productModel.find({ _id: { $in: [...productIds] } });
    if (products.length !== productIds.size) {
      return res.status(400).json({ success: false, message: "One or more products are no longer available." });
    }

    const productsById = new Map(products.map((product) => [String(product._id), product]));
    const orderItems = [...orderLines.values()].map(({ productId, color, size, quantity }) => {
      const product = productsById.get(productId);
      return {
        _id: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
        ...(color ? { color } : {}),
        ...(size ? { size } : {}),
      };
    });

    const subtotalCents = orderItems.reduce(
      (total, item) => total + Math.round(item.price * 100) * item.quantity,
      0,
    );
    const amount = (subtotalCents + SHIPPING_FEE_CENTS) / 100;

    order = await orderModel.create({
      userId: req.userId,
      items: orderItems,
      amount,
      address,
    });

    const lineItems = orderItems.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: [
            item.name,
            [item.color, item.size].filter(Boolean).join(" / "),
          ].filter(Boolean).join(" - "),
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));
    lineItems.push({
      price_data: {
        currency: "usd",
        product_data: { name: "Delivery charge" },
        unit_amount: SHIPPING_FEE_CENTS,
      },
      quantity: 1,
    });

    const session = await getStripeClient().checkout.sessions.create({
      line_items: lineItems,
      mode: "payment",
      client_reference_id: String(req.userId),
      metadata: { orderId: String(order._id) },
      success_url: `${FRONTEND_URL}/verify?orderId=${order._id}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${FRONTEND_URL}/verify?orderId=${order._id}&canceled=true`,
    });

    return res.json({ success: true, session_url: session.url });
  } catch (err) {
    console.error("Failed to create checkout session:", err);
    if (order) {
      try {
        await orderModel.findByIdAndDelete(order._id);
      } catch (cleanupError) {
        console.error("Failed to remove unpaid order:", cleanupError);
      }
    }
    return res.status(500).json({ success: false, message: "Unable to start checkout. Please try again." });
  }
};

const verifyOrder = async (req, res) => {
  try {
    const { orderId, sessionId } = req.body;
    if (!mongoose.isValidObjectId(orderId) || !sessionId) {
      return res.status(400).json({ success: false, message: "Order and checkout session are required." });
    }

    const order = await orderModel.findOne({ _id: orderId, userId: req.userId });
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    const session = await getStripeClient().checkout.sessions.retrieve(sessionId);
    if (
      session.metadata?.orderId !== String(order._id) ||
      session.client_reference_id !== String(req.userId) ||
      session.mode !== "payment" ||
      session.amount_total !== Math.round(order.amount * 100)
    ) {
      return res.status(403).json({ success: false, message: "This checkout session does not match the order." });
    }
    if (session.payment_status !== "paid") {
      return res.status(400).json({ success: false, message: "Payment has not been completed." });
    }

    if (!order.payment) {
      order.payment = true;
      await order.save();
      await userModel.findByIdAndUpdate(req.userId, { cartData: {} });

      try {
        const user = await userModel.findById(req.userId).select("name");
        await notificationsModel.create({
          message: `Order ${order._id} was paid by ${user?.name || "a customer"}`,
          orderId: order._id,
          user: user?.name || "",
        });
      } catch (notificationError) {
        console.error("Failed to create payment notification:", notificationError);
      }
    }

    return res.json({ success: true, message: "Payment confirmed." });
  } catch (err) {
    console.error("Failed to verify payment:", err);
    return res.status(500).json({ success: false, message: "Unable to verify payment. Please try again." });
  }
};

const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    if (!mongoose.isValidObjectId(orderId)) {
      return res.status(400).json({ success: false, message: "Invalid order ID" });
    }

    const order = await orderModel.findOneAndDelete({
      _id: orderId,
      userId: req.userId,
      payment: false,
    });
    if (!order) {
      return res.status(404).json({ success: false, message: "Unpaid order not found" });
    }
    return res.json({ success: true, message: "Unpaid order canceled." });
  } catch (err) {
    console.error("Failed to cancel order:", err);
    return res.status(500).json({ success: false, message: "Unable to cancel the order. Please try again." });
  }
};

const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.userId, payment: true });
    return res.json({ success: true, data: orders });
  } catch (err) {
    console.error("Failed to load customer orders:", err);
    return res.status(500).json({ success: false, message: "Unable to load your orders. Please try again." });
  }
};

const listOrders = async (_req, res) => {
  try {
    const orders = await orderModel
      .find({ payment: true })
      .sort({ createdAt: -1, _id: -1 })
      .populate("userId", "name email");
    return res.json({ success: true, data: orders });
  } catch (err) {
    console.error("Failed to load orders:", err);
    return res.status(500).json({ success: false, message: "Unable to load orders. Please try again." });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    if (!mongoose.isValidObjectId(orderId)) {
      return res.status(400).json({ success: false, message: "Invalid order ID" });
    }
    const order = await orderModel.findOneAndUpdate(
      { _id: orderId, payment: true },
      { status },
      { new: true, runValidators: true },
    );
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    return res.json({ success: true, message: "Order status updated successfully.", data: order });
  } catch (err) {
    console.error("Failed to update order status:", err);
    return res.status(500).json({ success: false, message: "Unable to update order status. Please try again." });
  }
};

export { placeOrder, verifyOrder, cancelOrder, userOrders, listOrders, updateStatus };
