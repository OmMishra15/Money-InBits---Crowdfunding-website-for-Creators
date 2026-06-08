"use server"
import { NextResponse } from "next/server";
import connectDB from "@/db/connectdb";
import Payment from "@/models/Payment";
import Razorpay from "razorpay";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import User from "@/models/User";

export async function POST(req) {
    await connectDB()
    let body = await req.formData()
    body = Object.fromEntries(body)


    let p = await Payment.findOne({oid : body.razorpay_order_id})
    if(!p){
        return NextResponse.json({success:"false",message:"Order Id not available"})
    }

    let user = await User.findOne({username:p.to_username})
    let secret = user.razorpay_secret

    let xx = validatePaymentVerification({"order_id":body.razorpay_order_id, "payment_id":body.razorpay_payment_id} , body.razorpay_signature, secret)
    if(xx){
        let updateddb = await Payment.findOneAndUpdate({oid : body.razorpay_order_id}, {done : "true"} , {new : true})
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_URL}/${updateddb.to_username}?paymentdone = true`)
    }
    else{
        return NextResponse.json({success:"false" , message:"Payment Verification Failed"})
    }
}