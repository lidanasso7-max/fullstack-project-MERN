import notificationsModel from '../models/notificationsModel.js'

export const getAllNotifications = async(req ,res)=>{

    try{
        const notifications = await notificationsModel.find().sort({createdAt:-1})
        res.json({success:true , data : notifications})
    }catch(err){
        console.error("Failed to load notifications:", err)
        res.status(500).json({success:false , message: "Unable to load notifications"})
    }

}

export const deleteNotification = async(req ,res)=>{
    try{
        const {id} = req.params
        const notification = await notificationsModel.findByIdAndDelete(id)
        if (!notification) {
            return res.status(404).json({success:false , message:"Notification not found"})
        }
        res.json({success:true , message:"Notification deleted successfully."})
    }catch(err){
        console.error("Failed to delete notification:", err)
        res.status(500).json({success:false , message:"Unable to delete notification"})
    }
}

export const clearAllNotifications = async(req ,res)=>{
    try{
        await notificationsModel.deleteMany({})
        res.json({success:true , message:"All notifications cleared successfully."})
    }catch(err){
        console.error("Failed to clear notifications:", err)
        res.status(500).json({success:false , message:"Unable to clear notifications"})
    }
}

export const markAsRead = async(req ,res)=>{
    try{
        const {id} = req.params
        const notification = await notificationsModel.findByIdAndUpdate(id , {isRead:true}, {new:true})
        if (!notification) {
            return res.status(404).json({success:false , message:"Notification not found"})
        }
        res.json({success:true , data:notification , message:"Notification marked as read."})
    }catch(err){
        console.error("Failed to mark notification as read:", err)
        res.status(500).json({success:false , message:"Unable to update notification"})
    }
}

export const createNotificationForOrder = async(orderData)=>{
    try{
        const {userId , _id} = orderData
        await notificationsModel.create({
            message:`New order received: ${_id}`,
            orderId:_id,
            user:userId ||"user unknown"
        })
    }
    catch(err){
        console.error("Failed to create order notification:", err)
    }
}