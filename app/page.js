import Link from "next/link";
export default function Home() {
  return (
    <>
      <div className="text-white flex justify-center items-center p-6 flex-col gap-5 m-25 md:h-16 ">
        <div className="text-3xl flex justify-center items-center md:gap-2 text-center gap-4 md:flex-row flex-row">
          Money - InBits
          <span className="flex md:items-center md:justify-center items-end">
            <lord-icon
              src="https://cdn.lordicon.com/ymgusxed.json"
              trigger="hover"
              style={{ width: "40px" }}
            ></lord-icon>
          </span>
        </div>
        <p>A crowdfunding platform for creators. </p>
        <p>
          Get funded by your fans and followers.{" "}
          <span className="hover:font-bold text-teal-400">Start now.</span>
        </p>
        <div className="flex justify-center items-center gap-5">
          <Link href={"/login"}>
            <button
              type="button"
              className="text-white bg-gradient-to-r rounded-lg from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
            >
              Start Here
            </button>
          </Link>
          <Link href={"#About"}>
            <button
              type="button"
              className="text-white bg-gradient-to-r rounded-lg from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
            >
              Read More
            </button>
          </Link>
        </div>
      </div>
      <div className="bg-white h-1 opacity-20"></div>
      <div className="text-white container mx-auto pb-32 pt-14 px-10">
        <h2 className="text-3xl font-bold text-center mb-14">
          Your Fans can buy you a Chai
        </h2>
        <div className="flex gap-5 justify-around">
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <img
              className="bg-slate-400 rounded-full p-2 text-black"
              width={88}
              src="/computer.svg"
              alt=""
            />
            <p className="font-bold text-center">Fans want to help</p>
            <p className="text-center">
              Your fans are available to support you
            </p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <img
              className="bg-slate-400 rounded-full p-2 text-black"
              width={88}
              src="/coin.svg"
              alt=""
            />
            <p className="font-bold text-center">Fans want to contribute</p>
            <p className="text-center">
              Your fans are willing to contribute financially
            </p>
          </div>
          <div className="item space-y-3 flex flex-col items-center justify-center">
            <img
              className="bg-slate-400 rounded-full p-2 text-black"
              width={88}
              src="/group.svg"
              alt=""
            />
            <p className="font-bold text-center">Fans want to collaborate</p>
            <p className="text-center">
              Your fans are ready to collaborate with you
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white h-1 opacity-10"></div>

      <div className="text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-center mb-14" id="About">
          Learn more about us
        </h2>
        <div className="text-white container mx-auto pb-32 pt-14 px-10">
          <div className="flex gap-5 justify-around">
            <Link
              href="https://github.com/OmMishra15/Money-InBits---Crowdfunding-website-for-Creators"
              target="_blank"
            >
              <div className="item space-y-3 flex flex-col items-center justify-center">
                <img
                  className="bg-slate-400 rounded-full p-2 text-black"
                  width={88}
                  src="/github.svg"
                  alt="Github Logo"
                />
                <p className="font-bold text-center text-2xl">Github</p>
                <p className="text-center font-semibold">
                  Check Out my Project Repository
                </p>
              </div>
            </Link>
            <Link
              href="https://www.linkedin.com/in/om-mishra-611361360/"
              target="_blank"
            >
              <div className="item space-y-3 flex flex-col items-center justify-center">
                <img
                  className="bg-slate-400 rounded-full p-2 text-black"
                  width={88}
                  src="/link.svg"
                  alt=""
                />
                <p className="font-bold text-center text-2xl">Linkedin</p>
                <p className="text-center font-semibold">
                  Check out my Linkedin Profile
                </p>
              </div>
            </Link>
          </div>
        </div>
        <div className="bg-white h-1 opacity-10"></div>
      </div>
    </>
  );
}
