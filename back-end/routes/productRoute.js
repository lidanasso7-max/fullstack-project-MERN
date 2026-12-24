import express from 'express'
import multer from "multer"
import path from "node:path"
import { fileURLToPath } from "node:url"
import {addProduct , listProducts , removeProduct} from "../controllers/productController.js"
import adminAuth from "../middleware/adminAuth.js"

const productRouter = express.Router()
const uploadsDirectory = fileURLToPath(new URL("../uploads/", import.meta.url))

const storage = process.env.VERCEL
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: uploadsDirectory,
      filename: (req, file, cb) => {
        return cb(null, `${Date.now()}-${path.basename(file.originalname)}`)
      },
    })

const upload = multer({
    storage,
    limits:{fileSize:5 * 1024 * 1024},
    fileFilter:(req,file,cb)=>{
        if(file.mimetype.startsWith("image/")){
            return cb(null,true)
        }
        return cb(new Error("Only image uploads are allowed"))
    }
})

const uploadProductImage = (req, res, next) => {
    upload.single("image")(req, res, (err) => {
        if (err) {
            const message =
                err.code === "LIMIT_FILE_SIZE"
                    ? "Product images must be 5 MB or smaller."
                    : err.message === "Only image uploads are allowed"
                        ? "Please upload an image file."
                        : err.message;
            return res.status(400).json({success:false, message})
        }
        return next()
    })
}

productRouter.post("/add" , adminAuth, uploadProductImage , addProduct)
productRouter.get("/list" , listProducts)
productRouter.post("/remove" , adminAuth, removeProduct)

export default productRouter