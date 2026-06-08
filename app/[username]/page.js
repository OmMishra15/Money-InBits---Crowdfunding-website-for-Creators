import React from "react";
import PaymentPage from "../components/PaymentPage";
import connectDB from "@/db/connectdb";
import User from "@/models/User";
import { notFound } from "next/navigation";

const username = async ({ params }) => {
  const id = await params;
  await connectDB()
  let u = await User.findOne({username : id.username})
  if(!u){
    return notFound()
  }
  return (
    <>
      <PaymentPage username = {id.username}/>
    </>
  );
};
export default username;

export async function generateMetadata({ params }) {
  const id = await params;
  return {
    title: `${id.username} - Money-InBits`
  }
}
