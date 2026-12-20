import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "user doesn't exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credntials" });
    }

    const token = createToken(user._id);

    res.json({ success: true, token });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Error" });
  }
};

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

const registerUser = async (req, res) => {

  const { name, email, password } = req.body;

  try {
    const exist = await userModel.findOne({ email });

    if (exist) {
      return res.json({ success: false, message: "user already exists" });
    }

    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "pleaser enter a valid email",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name: name,
      email: email,
      password: hashedPassword,
    });

    const user = await newUser.save();
    const token = await createToken(user._id);

    res.json({ success: true, token });

  } catch (err) {

    console.log(err);
    res.json({ success: false, message:err.message });
    
  }
};

export const getAllUsers = async(req ,res)=>{
  try{
    const users = await userModel.find().select("-password")
    res.json({success:false , message:"Error"})
  }catch(err){
    console.log(err)
    res.json({success:false , message :"Error"})
  }
}

export const deleteUser = async(req , res)=>
  {
  try{
    const {id} = req.params
    const deletedUser = await userModel.findByIdAndDelete(id)
    if(!deletedUser){
      return res.status(500).json({success:false , message:"Error"})
    }
    res.json({success : true , message : ""})
  }catch(err){
    console.error(err)
    res.json({success : false , message:"Error"})
  }
}

export const makeAdmin = async(req , res)=>{
  try{
    const {id} = req.params
    const updatedUser = await userModel.findByIdAndUpdate(
      id,
      {role:"admin"},
      {new:true}
    )
    if(!updatedUser){
      return res.status(404).json({success:false , message:"the user not exist"})
    }
    res.json({success :true , message:"The user has been promoted to  Admin" , data:updatedUser})
  }catch(err){
    console.error("something wrong happens while promoting the user❌",err)
    res.status(500).json({success:false , message:"server issue"})
  }
}

export const demoteToUser = async(req ,res)=>{
  try {
    const {id} = req.params
    const user = userModel.findById(id)
    if(!user){
      return res.staus(404).json({success:flase  , message :"user Not Found"})
    }
    if(user.role !== "admin"){
      return res.status(400).json({success:flase , message : 'the user not admin'})
    }
    user.role = "user"
    await user.save()
    res.json({success:true , message : "the user returned admin successfully " , user})
  }catch(err){
      res.status(500).json({success:false , message:err.message})
  }
}


export {loginUser , registerUser}
