import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({ success: false, message: "Invalid email or password." });
    }

    const token = createToken(user._id);

    res.json({ success: true, token });
  } catch (err) {
    console.error("Failed to sign in:", err);
    res.json({ success: false, message: "Unable to sign in. Please try again." });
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
      return res.json({ success: false, message: "An account with this email already exists." });
    }

    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email address.",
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

    console.error("Failed to create account:", err);
    res.json({ success: false, message: "Unable to create your account. Please try again." });
    
  }
};

export const getAllUsers = async(req ,res)=>{
  try{
    const users = await userModel.find().select("-password")
    res.json({success:true , data:users})
  }catch(err){
    console.error("Failed to load users:", err)
    res.status(500).json({success:false , message :"Unable to load users"})
  }
}

export const getCurrentUser = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("name email role");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }
    return res.json({ success: true, data: user });
  } catch (err) {
    console.error("Failed to load the current user:", err);
    return res.status(500).json({ success: false, message: "Unable to load your profile." });
  }
};

export const deleteUser = async(req , res)=>
  {
  try{
    const {id} = req.params
    const deletedUser = await userModel.findByIdAndDelete(id)
    if(!deletedUser){
      return res.status(404).json({success:false , message:"User not found"})
    }
    res.json({success : true , message : "User deleted successfully."})
  }catch(err){
    console.error("Failed to delete user:", err)
    res.status(500).json({success : false , message:"Unable to delete user. Please try again."})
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
      return res.status(404).json({success:false , message:"User not found"})
    }
    res.json({success :true , message:"User promoted to admin successfully." , data:{_id:updatedUser._id, role:updatedUser.role}})
  }catch(err){
    console.error("Failed to promote user:", err)
    res.status(500).json({success:false , message:"Unable to promote user. Please try again."})
  }
}

export const demoteToUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedUser = await userModel.findByIdAndUpdate(
      id,
      { role: "user" },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.json({
      success: true,
      message: "User demoted successfully.",
      data: { _id: updatedUser._id, role: updatedUser.role },
    });
  } catch (err) {
    console.error("Failed to demote user:", err);
    return res.status(500).json({
      success: false,
      message: "Unable to demote user. Please try again.",
    });
  }
};


export {loginUser , registerUser}
