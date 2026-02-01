import { razorpayInstance } from "../config/razorpay.js";
import crypto from 'crypto';
import dotenv from 'dotenv';
dotenv.config();

export const createOrder = async( req, res)=>{
    try
    { const {amount} = req.body;

     const option ={
        amount : amount*100,
        currency: "INR",
        receipt: `receipt_${Date.now()}`
     }

     const order = await razorpayInstance.orders.create(option);
       res.json(order);
    }
    catch(err){
        console.log(err);
       return res.status(500).json({message:"Something went wrong in create order"});
    }

     }




export const verifyPayment = async(req, res)=>{
    try{
        const{razorpay_order_id, razorpay_payment_id, razorpay_signature} = req.body;
        
        const signature = razorpay_order_id +'|' + razorpay_payment_id;

        const expectedSignature = crypto.
        createHmac('sha256',process.env.RAZORPAY_KEY_SECRET)
        .update(signature.toString())
        .digest('hex');
        if(expectedSignature === razorpay_signature){
            return res.status(200).json({message:"Payment verified successfully"});
        }
        else{
            return res.json({success:false, message:"Invalid signature sent!"});
        }

    }
    catch(err){
        console.log(err);
         return res.status(500).json({message:"Something went wrong in verify payment"});
    }
}

