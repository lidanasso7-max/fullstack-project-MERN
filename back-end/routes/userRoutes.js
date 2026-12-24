import express from "express"
import adminAuth from "../middleware/adminAuth.js"
import authMiddleware from "../middleware/auth.js"

import { loginUser, registerUser, getCurrentUser, demoteToUser, getAllUsers, deleteUser, makeAdmin } from "../controllers/userController.js"

const userRouter = express.Router()

userRouter.post("/login" ,loginUser )

userRouter.post("/register" , registerUser)

userRouter.get("/me", authMiddleware, getCurrentUser)

userRouter.get("/list" , adminAuth, getAllUsers)

userRouter.delete("/delete/:id" , adminAuth, deleteUser)

userRouter.put("/make-admin/:id" , adminAuth, makeAdmin)

userRouter.put("/demote/:id" , adminAuth, demoteToUser)

export default userRouter