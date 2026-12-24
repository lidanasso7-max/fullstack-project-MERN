import express from "express"
import cors from "cors"
import connectDB from "./config/db.js"
import 'dotenv/config.js'
import { fileURLToPath } from "node:url"
import userRouter from "./routes/userRoutes.js"
import orderRouter from "./routes/orderRoutes.js"
import productRouter from "./routes/productRoute.js"
import cartRouter from "./routes/cartRoutes.js"
import adminRouter from './routes/adminRoutes.js'
import notificationsRoutes from "./routes/notificationsRoutes.js"

const app = express()

const PORT =process.env.PORT || 4000
const uploadsDirectory = fileURLToPath(new URL("./uploads/", import.meta.url))

app.use(express.json())


app.use(cors())
app.use("/images" ,express.static(uploadsDirectory))
app.use("/api/user" , userRouter)
app.use("/api/order" , orderRouter)
app.use("/api/product" , productRouter)
app.use("/api/cart" , cartRouter)
app.use("/api/admin" , adminRouter)
app.use("/api/users" , userRouter)
app.use("/api/notifications" , notificationsRoutes)


app.get("/" , (req ,res)=>{
    res.send("E-commerce API is running.")
})

const startServer = async () => {
    await connectDB()
    if (!process.env.VERCEL) {
        app.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}.`)
        })
    }
}

startServer()

export default app