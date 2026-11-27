import jwt from 'jsonwebtoken'

const authMiddleware = async(req , res)=>{
    const {token} = req.headers
    if(!token){
        res.json({success:false , message : "login again"})
    }

    try{
        const token_decode = jwt.verify(token , process.env.JWT_SECRET)
        req.userId = token_decode.id
        next()
    }catch(err){
        console.log(err)
        res.json({success:false , message : err.message})
    }
}

export default authMiddleware