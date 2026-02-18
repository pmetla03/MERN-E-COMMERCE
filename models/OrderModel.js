import mongoose from "mongoose";

const orderSchema=new mongoose.Schema({
        product:[
            {
               type: mongoose.ObjectId,
                ref:'Products'
        }
        ],
        cartItems:{ },
        payment:{ },
        paymentMode:{
            type:String,
            required:true
        },
        buyer:{
              type: mongoose.ObjectId,
              ref:'Users'
        },
        status:{
            type:String,
            default:'Not Process',
            enum:['Not Process','Processing','Shipped','Cancel','delivered']
        },
        paymentAmount:{
            type:String,
            required:true
        }
       
       
},{
    timestamps:true
})

export default mongoose.model('Order',orderSchema)