import jwt from 'jsonwebtoken'
import { config } from '../config/index.js'
import { userCollection } from '../modules/auth/auth.service.js'

export const auth = ()=>{
    return async (req, res, next) =>{
        try {
            const authHeader = req.headers.authorization
            // console.log(authHeader)
            if(!authHeader || !authHeader.startsWith("Bearer")){
                throw new Error("Unauthorized!")
            }
            const token = authHeader.split(" ")[1];
            
            if(!token){
                throw new Error("Unauthorized!")
            }
            const secret = config.secret
            const decoded = jwt.verify(token, secret)
            const user = await userCollection.findOne({email : decoded.email})
            
            if(!user){
                 throw new Error("No user found");
            }
            const payload = {
                id : user._id,
                name : user.name,
                email : user.email,
            }
            req.user = payload
            // console.log(req.user)
            next()
        } catch (error) {
            res.status(400).json({
                err : error.message
            })
        }
    }
}