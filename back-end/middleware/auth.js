import jwt from 'jsonwebtoken'

const authMiddleware = async(req, res, next)=>{
    const {token} = req.headers
    if(!token){
        return res.status(401).json({success:false , message : "Please sign in to continue."})
    }

    try{
        const token_decode = jwt.verify(token , process.env.JWT_SECRET)
        req.userId = token_decode.id
        next()
    }catch(err){
        console.warn("Authentication failed:", err.message)
        return res.status(401).json({success:false , message : "Your session is invalid or expired. Please sign in again."})
    }
}

export default authMiddleware