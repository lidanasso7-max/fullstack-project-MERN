import productModel from "../models/productModel.js"

import fs from "fs"

const addProduct = async(req ,res)=>{
    try{
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Product image is required" });
        }

        const product = new productModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            image: req.file.filename
        });
        await product.save()
        res.json({success : true , message:"product Added"})
    }catch(err){
        console.log(err)
        res.status(500).json({success:false , message:err.message})
    }
}


const listProducts = async(req ,res)=>{
    try{
        const products = await productModel.find({})
        res.json({success:true , data :products})
    }catch(err){
        console.log(err)
        res.json({success:false , message:err.message})
    }
}


const removeProduct = async(req,res)=>{
    try{
        const product = await productModel.findById(req.body.id)
        console.log(req.body)
        fs.unlink( `uploads/${product.image}` , ()=>{} )
        await productModel.findbyIdAndDelete(req.body.id)
        res.json({success :true , message : "product Removed"})
    }catch(err){
        console.log(err)
        res.json({success:false , message : err.message})
    }
}

export {addProduct , listProducts , removeProduct}