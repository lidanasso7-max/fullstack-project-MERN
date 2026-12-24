import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
    userId : {type : String, ref:"user", required:true},
    items : {type:Array , required :true} ,
    amount:{type : Number , required:true, min:0},
    address : {type : Object , required :true },
     status : {
        type :String ,
        enum:["pending" , "on the way" , "delivered"] ,
        default : "pending"
     },
     createdAt : {type:Date , default:Date.now},
     payment:{type:Boolean , default : false}
})

const orderModel = mongoose.models.order || mongoose.model("order" , orderSchema)
export default orderModel