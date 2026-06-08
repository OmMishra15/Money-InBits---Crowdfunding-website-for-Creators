import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SessionWrapper from "./components/SessionWrapper";
import Script from "next/script";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Money-In-Bits",
  description: "This website is a crowdfunding website for Creators",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className=" [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)] ">
        <SessionWrapper refetchOnWindowFocus={false}>
          <Navbar />
          <ToastContainer />
          <div className="flex-1 min-h-screen pb-10 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)] ">
            {children}
          </div>
          <Footer />
        </SessionWrapper>
        <Script
          src="https://cdn.lordicon.com/lordicon.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
