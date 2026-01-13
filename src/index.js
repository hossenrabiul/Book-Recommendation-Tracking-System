import express from 'express';
import cors from 'cors'
import dotenv from 'dotenv'
const app = express();
app.use(express.json());
app.use(cors());
dotenv.config()     



app.get("/", (req, res) =>{
    res.send("Hey this is from server")
})

const port = process.env.PORT
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
})