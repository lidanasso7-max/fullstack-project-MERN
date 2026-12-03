import express from "express" 
import { placeOrder, verifyOrder, userOrders, listOrders, updateStatus } from "../controllers/orderController.js"
import authMiddleware from "../middleware/auth.js"

const orderRouter = express.Router()

orderRouter.post("/place" , authMiddleware, placeOrder)
orderRouter.post("/verify" ,authMiddleware, verifyOrder)
orderRouter.post("/userorders" ,authMiddleware, userOrders)
orderRouter.post("/list" ,authMiddleware, listOrders)
orderRouter.post("/status" ,authMiddleware, updateStatus)

export default orderRouter