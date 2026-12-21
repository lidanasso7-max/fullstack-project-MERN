import notificationsModel from '../models/notificationsModel.js'

import orderModel from "../models/orderModel.js"

export const getAllNotifications = async(req ,res)=>{

    try{
        const notifications = await notificationsModel.find().sort({createdAt:-1})
        res.json({success:true , data : notifications})
    }catch(err){
        console.error("Error with geting the notifications ❌")
        res.json({success:false , message: "Server Error"})
    }

}

export const dleteNotification = async(req ,res)=>{
    try{
        const {id} = req.params
        await notificationsModel.findByIdAndDelete(id)
        res.json({success:true , message:"notification has been deleted"})
    }catch(err){
        console.error(err)
        res.json({success:false , message:"Error with deleting"})
    }
}

export const clearAllNotifications = async(req ,res)=>{
    try{
        await notificationsModel.deleteMany({})
        res.json({success:false , message:"the all notifications are deleted "})
    }catch(err){
        console.error(err)
        res.status(500).json({success:false , message:"Error while deleting all the notifications"})
    }
}

export const markAsRead = async(req ,res)=>{
    try{
        const {id} = req.params
        await notificationsModel.findByIdAndDelete(id , {isRead:true})
        res.json({success:true , message:"notification is readed "})
    }catch(err){
        res.status(500).json({success:false , message:"Error with updateing the status of the notification"})
    }
}

export const createNotificationForOrder = async(orderData)=>{
    try{
        const {userId , _id} = orderData
        await notificationsModel.create({
            message:`new order is created with id:${_id}`,
            orderId:_id,
            user:userId ||"user unknown"
        })
    }
    catch(err){
        console.error({success:false , message:"Error with createing the notifications's order ❌" , err})
    }
}