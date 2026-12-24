import express from 'express'
import adminAuth from "../middleware/adminAuth.js"

import { getAllNotifications, deleteNotification, clearAllNotifications, markAsRead } from '../controllers/notificationsController.js'

const router = express.Router()

router.get("/list" , adminAuth, getAllNotifications)
router.delete("/delete/:id" , adminAuth, deleteNotification)
router.delete("/clear" , adminAuth, clearAllNotifications)
router.patch("/read/:id" , adminAuth, markAsRead)

export default router