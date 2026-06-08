"use client";
import { React, useEffect, useState } from "react";
import Script from "next/script";
import { inititate, fetchpayment, fetchuser } from "@/actions/useractions";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { Bounce, ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const PaymentPage = ({ username }) => {
  const [paymentform, setpaymentform] = useState({
    name: "",
    message: "",
    amount: "",
  });
  const [payments, setpayments] = useState([]);
  const [currentuser, setcurrentuser] = useState({});
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    getdata();
  }, []);

  const pay = async (amount) => {
    if (!window || !window.Razorpay) {
      alert(
        "The secure payment gateway is initializing. Please wait a moment and try again!"
      );
      return;
    }
    let a = await inititate(amount, username, paymentform);
    let orderId = a.id;
    const options = {
      key: currentuser.razorpay_id, // Replace with your Razorpay key_id
      amount: amount, // Amount is in currency subunits.
      currency: "INR",
      name: "Money-InBits",
      description: "Test Transaction",
      order_id: orderId, // This is the order_id created in the backend/
      callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
      prefill: {
        name: "Gaurav Kumar",
        email: "gaurav.kumar@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#F37254",
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleChange = (e) => {
    setpaymentform({ ...paymentform, [e.target.name]: e.target.value });
  };

  async function getdata() {
    let curruser = await fetchuser(username);
    setcurrentuser(curruser);
    let dbpayments = await fetchpayment(username);
    setpayments(dbpayments);
  }
  return (
    <>
      {/* <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      /> */}
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
      ></Script>
      <div className="cover w-full bg-red-50 relative">
        <img
          className="object-fit w-full md:h-[350] h-[280] m-auto "
          src={currentuser.coverpic}
        ></img>
        <div className="absolute -bottom-15 md:left-[47%] left-[36%] overflow-hidden size-28 rounded-full">
          <img
            className="h-32 w-32 object-cover size-28"
            src={currentuser.profilepic}
          ></img>
        </div>
      </div>
      <div className="flex flex-col justify-center items-center gap-2 text-white">
        <div className="font-bold text-lg mt-14">@{username}</div>
        <div className="text-slate-500">Lets Help {username}</div>
        <div className="text-slate-500">
          {payments.length} Payments . ₹{payments.reduce((a,b)=>a+Number(b.amount)/100,0)} Money 
          Raised
        </div>
      </div>
      <div className="md:flex items-center justify-center my-10 pb-10 ">
        <div className="grid md:grid-cols-[50%_60%] gap-9 text-white w-[80%]">
          <div className="bg-slate-900 md:p-5 mx-15 md:mx-0">
            <h1 className="mb-5 text-center text-2xl font-bold mt-5 md:mt-0">Top 10 Supporters</h1>
            <ul className="">
              {payments.length == 0 && <li>"No Supporters Yet"</li>}
              {payments.map((items, index) => {
                return (
                  <li key={index} className="px-5 flex items-center gap-2 my-4 md:my-2">
                    <span>
                      <lord-icon
                        src="https://cdn.lordicon.com/spzqjmbt.json"
                        trigger="hover"
                        style={{ width: "24px" }}
                        className="invert flex"
                      ></lord-icon>
                    </span>
                    {items.name} donated {""}
                    ₹{Number.parseInt(items.amount) / 100} {""}
                    with the message {items.message}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="bg-slate-900 md:p-5 mx-15">
            <h1 className="mb-5 text-center text-2xl font-bold mt-3">
              Make A Payment
            </h1>
            <div className="flex flex-col gap-5 px-2">
              <input
                type="text"
                placeholder="Enter Name"
                className="p-2 bg-slate-500 rounded-lg"
                onChange={handleChange}
                value={paymentform.name}
                name="name"
                suppressHydrationWarning={true}
              ></input>
              <input
                type="text"
                placeholder="Enter Message"
                className="p-2 bg-slate-500 rounded-lg"
                onChange={handleChange}
                value={paymentform.message}
                name="message"
                suppressHydrationWarning={true}
              ></input>
              <input
                type="text"
                placeholder="Enter Amount"
                className="p-2 bg-slate-500 rounded-lg"
                onChange={handleChange}
                value={paymentform.amount}
                name="amount"
                suppressHydrationWarning={true}
              ></input>
              <button
                type="button"
                className="text-white disabled:to-slate-700 disabled:from-blue-100  bg-gradient-to-r rounded-lg from-blue-500 to-violet-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
                disabled={
                  paymentform.name?.length < 3 ||
                  paymentform.message?.length < 4 ||
                  paymentform.amount?.length < 1
                }
                onClick={() => {
                  pay(Number.parseInt(paymentform.amount) * 100);
                }}
              >
                Pay
              </button>
            </div>
            <div className="flex md:flex-row gap-5 mt-5 px-4 mb-4">
              <button
                type="button"
                className="text-white bg-gradient-to-r rounded-lg w-fit from-cyan-400 via-cyan-500 to-cyan-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5  disabled:to-slate-700 disabled:from-blue-100"
                disabled={
                  paymentform.name?.length < 3 ||
                  paymentform.message?.length < 4 ||
                  paymentform.amount?.length < 1
                }
                onClick={() => {
                  pay(1000);
                }}
                suppressHydrationWarning={true}
              >
                Pay ₹10
              </button>
              <button
                type="button"
                className="text-white bg-gradient-to-r rounded-lg w-fit from-cyan-400 via-cyan-500 to-cyan-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5  disabled:to-slate-700 disabled:from-blue-100"
                disabled={
                  paymentform.name?.length < 3 ||
                  paymentform.message?.length < 4 ||
                  paymentform.amount?.length < 1
                }
                onClick={() => {
                  pay(2000);
                }}
                suppressHydrationWarning={true}
              >
                Pay ₹20
              </button>
              <button
                type="button"
                className="text-white bg-gradient-to-r rounded-lg w-fit from-cyan-400 via-cyan-500 to-cyan-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5  disabled:to-slate-500 disabled:from-purple-100"
                disabled={
                  paymentform.name?.length < 3 ||
                  paymentform.message?.length < 4 ||
                  paymentform.amount?.length < 1
                }
                onClick={() => {
                  pay(5000);
                }}
                suppressHydrationWarning={true}
              >
                Pay ₹50
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
