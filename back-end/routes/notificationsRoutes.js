import express from 'express'

import { getAllNotifications , dleteNotification , clearAllNotifications , markAsRead } from '../controllers/notificationController'

const router = express.Router()

router.get("/list" , getAllNotifications)
router.delete("/delete:id" , dleteNotification)
router.delete("/clear" , clearAllNotifications)
router.patch("/read/:id" , markAsRead)

export default router