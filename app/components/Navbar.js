"use client";
import Link from "next/link";
import { React, useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";

const Navbar = () => {
  const { data: session } = useSession();
  const [showdropdown, setshowdropdown] = useState(false);

  return (
    <>
      <nav className="bg-blue-950 flex justify-between items-center py-5 text-white px-5 relative">
        <Link href={"/"}>
          <div className="font-extrabold flex justify-center items-center gap-0.5">
            Money-InBits
            <span>
              <lord-icon
                src="https://cdn.lordicon.com/ymgusxed.json"
                trigger="hover"
                style={{ width: "40px" }}
              ></lord-icon>
            </span>
          </div>
        </Link>
        {session && (
          <div>
            <button
              id="dropdownDefaultButton"
              data-dropdown-toggle="dropdown"
              className="text-white bg-gradient-to-br rounded-lg from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 mx-5"
              type="button"
              onMouseDown={()=>setshowdropdown(!showdropdown)}
              onBlur={() => {
                setTimeout(() => {
                  setshowdropdown(false);
                }, 150);
              }}
            >
              
              Welcome {session.user.name}
            </button>

            <div
              id="dropdown"
              className={`z-10 ${
                showdropdown ? "" : "hidden"
              } absolute border border-default-medium bg-gradient-to-br rounded-b-lg from-purple-600 to-blue-500 rounded-base shadow-lg w-30 right-10 top-16`}
            >
              <ul
                className="p-2 text-sm text-body font-medium"
                aria-labelledby="dropdownDefaultButton"
              >
                <li>
                  <Link
                    href={"/dashboard"}
                    className="inline-flex items-center w-full p-2 hover:text-heading rounded"
                  >
                    Dashboard
                  </Link>
                </li>
                <hr></hr>
                <li>
                  <Link
                    href={`/${session.user.name}`}
                    className="inline-flex items-center w-full p-2 hover:text-heading rounded"
                  >
                    Your Page
                  </Link>
                </li>
                <hr></hr>
                <li>
                  <Link
                    href="#"
                    className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"
                    onClick={() => signOut()}
                  >
                    Sign out
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        )}
        {!session && (
          <Link href={"/login"}>
            <button
              type="button"
              className="text-white bg-gradient-to-br rounded-lg from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
            >
              Log In
            </button>
          </Link>
        )}
      </nav>
    </>
  );
};

export default Navbar;
