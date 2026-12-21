import productModel from "../models/productModel.js"

import fs from "fs"

const addProduct = async(req ,res)=>{
    try{
        if (!req.file) {
            return req.file.buffer.toString("base64")
        }

        const product = new productModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            image: ImageData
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
        if(!product){
            return res.json({success:false , message:"product not found"})
        }
        await productModel.findbyIdAndDelete(req.body.id)
        res.json({success :true , message : "product Removed"})
    }catch(err){
        console.log(err)
        res.json({success:false , message : err.message})
    }
}

export {addProduct , listProducts , removeProduct}