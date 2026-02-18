// const mongoose =require('mongoose');
import mongoose  from 'mongoose';
// const colors= require('colors')
import color from 'colors'
const connectDB=async()=>{
 try {
    const conn=mongoose.connect(process.env.MONGO_URL)
    console.log(`MongoDb Connected on`.bgCyan.white)
 } catch (error) {
    console.log(`error inMongoDb ${error}`.bgRed.white)
 }
}

export default connectDB;