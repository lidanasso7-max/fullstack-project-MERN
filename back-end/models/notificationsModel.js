import mongoose from 'mongoose'

const notificationsSchema = new mongoose.Schema({
    message : {type:String , required:true},
    orderId : {type:mongoose.Schema.Types.ObjectId , ref:"order"},
    user : {type:String , default:""},
    isRead : {type:Boolean , default:false},
    createdAt : {type:Date , default:Date.now},
})

const notificationsModel = mongoose.models.notification || mongoose.model("notification" ,notificationsSchema )

export default notificationsSchema