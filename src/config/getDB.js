import { initDB } from "./DB.js"

export const getDB = async ()=>{
   return await initDB()
}