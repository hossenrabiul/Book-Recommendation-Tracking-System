import { reviewServices } from "./review.service.js"

const addReview = async (req, res) =>{
    try {
        req.body.id = req.user.id
        const result = await reviewServices.addReview(req.params.id, req.body)
        res.status(201).json({
            success : true,
            message : "Add review to this book successfully",
            data : result
        })
    } catch (error) {
        res.status(500).json({
            success : false,
            message : "Failed to add review",
            err : error.message
        })
    }
}
export const reviewController = {
    addReview
}