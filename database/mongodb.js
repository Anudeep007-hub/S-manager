import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "../config/env.js";  

if(!DB_URI) {
    throw new Error('Please define the DB_URI ')
}; 

const connectDB = async (req,res) => {
    try { 
        await mongoose.connect(DB_URI); 
        console.log('Conneted to the MONGO DATABASE');

    } catch (error) {
        console.log('Cannot be connected to database')
    }
}


export default connectDB
