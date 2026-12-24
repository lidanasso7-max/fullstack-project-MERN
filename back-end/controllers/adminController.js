import userModel from "../models/userModel.js"
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'

export const adminLogin = async(req ,res)=>{
    try{
        const {email , password} = req.body
        const user = await userModel.findOne({email})
        if(!user){
            return res.status(404).json({success:false, message:"Invalid email or password."})
        }
        if(user.role !=="admin"){
            return res.status(403).json({success:false, message:"You do not have permission to access the admin panel."})
        }
        const isMatch = await bcrypt.compare(password , user.password)
        if(!isMatch){
            return res.status(400).json({success:false, message:"Invalid email or password."})
        }

        const token = jwt.sign({id:user._id , isAdmin:user.role} , process.env.JWT_SECRET , {expiresIn:"1d"})
        res.json({
            success:true , token , user:{name : user.name ,  email :user.email}
        })
    }catch(err){
        console.error("Failed to sign in to the admin panel:", err)
        res.status(500).json({success:false, message:"Unable to sign in right now. Please try again."})
    }
}

export default adminLogin