import { userServices } from "./user.service.js"

const getAllUser = async (req, res) =>{
    try {
        const result = await userServices.getAllUser()
        res.status(200).json({
            success : true,
            message : "User retrived successfully",
            data : result,
        })
    } catch (error) {
        res.status(500).json({
            success : false,
            message : "Failed to retrive user",
            err : error.message
        })
    }
}
const updateUser = async (req, res) =>{
    try {
        const id = req.params.id
        const role = req.body.role;
    
        const result = await userServices.updateUser(id, role)
        res.status(200).json({
            success : true,
            message : "User updated successfully",
            data : result,
        })
    } catch (error) {
        res.status(500).json({
            success : false,
            message : "Failed to update user",
            err : error.message
        })
    }
}
export const userController = {
    getAllUser,
    updateUser,
}