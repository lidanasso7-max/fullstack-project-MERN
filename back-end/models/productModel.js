import mongoose, { Schema } from 'mongoose'

const productSchema = new Schema({
    name :{type:String , required:true},
    description:{type:String , required:true},
    price :{type:String , required :true},
    Image:{type:String , required:true},
    category:{type:String , required:true}
})

const prouductModel = mongoose.models.product || mongoose.model("product" , productSchema)
export default productSchema;