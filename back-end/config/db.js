import mongoose from "mongoose"
import dns from "node:dns"
import dotenv from "dotenv"

dotenv.config()

let cached = globalThis.__mongooseConn
if (!cached) {
  cached = globalThis.__mongooseConn = { conn: null, promise: null }
}

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return mongoose.connection
  }

  if (cached.conn) {
    return cached.conn
  }

  if (!cached.promise) {
    if (!process.env.VERCEL) {
      dns.setServers(["1.1.1.1", "1.0.0.1"])
    }

    cached.promise = mongoose
      .connect(process.env.MONGO_URI)
      .then((m) => {
        console.log("Connected to MongoDB.")
        return m.connection
      })
      .catch((err) => {
        cached.promise = null
        throw err
      })
  }

  cached.conn = await cached.promise
  return cached.conn
}

export default connectDB