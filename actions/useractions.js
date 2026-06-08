"use server";
import Razorpay from "razorpay";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectdb";
import User from "@/models/User";

export const inititate = async (amount, to_username, paymentform) => {
  await connectDB();
  let user = await User.findOne({ username: to_username });
  let secret = user.razorpay_secret;
  let id = user.razorpay_id;
  var instance = new Razorpay({
    key_id: id,
    key_secret: secret,
  });

  let options = {
    amount: Number.parseInt(amount),
    currency: "INR",
  };

  const x = await instance.orders.create(options);

  await Payment.create({
    oid: x.id,
    amount: amount,
    to_username: to_username,
    name: paymentform?.name || "",
    message: paymentform?.message || "",
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return x;
};

export async function fetchuser(username) {
  await connectDB();

  let u = await User.findOne({ username: username });
  let user = u.toObject({ flattenObjectIds: true });
  return user;
}

export async function fetchpayment(username) {
  await connectDB();
  let p = await Payment.find({ to_username: username, done: true })
    .sort({ amount: -1 })
    .limit(10)
    .lean();
  let payment = JSON.parse(JSON.stringify(p));
  return payment;
}

export async function updateProfile(data, oldusername) {
  await connectDB();
  let newdata = Object.fromEntries(data);

  if (oldusername != newdata.username) {
    let u = await User.findOne({ username: newdata.username });
    if (u) {
      return { success : false, error: "Username already exists" }
    }
    await User.updateOne({email: newdata.email}, newdata)
    
    await Payment.updateMany({to_username:oldusername},{to_username:newdata.username})

    return {
      success: true,
      message: "Profile and Username updated successfully!",
    };

  } else {
    await User.updateOne({ email: newdata.email }, newdata);
    return { success: true, message: "Profile adjustments updated successfully!" };
  }
}
