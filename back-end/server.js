import express from "express"
import cors from "cors"
import connectDB from "./config/db.js"
import 'dotenv/config.js'
import userRouter from "./routes/userRoutes.js"
import orderRouter from "./routes/orderRoutes.js"
import productRouter from "./routes/productRoute.js"
import cartRouter from "./routes/cartRoutes.js"
import adminRouter from './routes/adminRoutes.js'
import notificationsRoutes from "./routes/notificationsRoutes.js"
const app = express()

const PORT = 4000

app.use(express.json())


app.use(cors())
app.use("/images" ,express.static("uploads"))
app.use("/api/user" , userRouter)
app.use("/api/order" , orderRouter)
app.use("/api/product" , productRouter)
app.use("/api/cart" , cartRouter)
app.use("/api/admin" , adminRouter)
app.use("/api/users" , userRouter)
app.use("/api/notifications" , notificationsRoutes)


app.get("/" , (req ,res)=>{
    res.send("API working")
})

app.listen(PORT , async()=>{
    connectDB()
    console.log(`server is runing ${PORT}`)
})