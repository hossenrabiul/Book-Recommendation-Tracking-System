import { ObjectId } from "mongodb"
import { userCollection } from "../auth/auth.service.js"

const getAllUser = async()=>{
    const result = await userCollection.find().toArray()
    return result
}
const updateUser = async (id, role) =>{
    const filter =  {_id : new ObjectId(id)}
    const user = await userCollection.findOne(filter);

    if(!user){
        throw new Error("No user found")
    }
    const updateDoc = {
        $set : {
            role : role,
        }
    }
    const result = await userCollection.updateOne(filter, updateDoc)
    return result
}
export const userServices = {
    getAllUser,
    updateUser,
}