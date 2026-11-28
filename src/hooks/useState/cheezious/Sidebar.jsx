import React from "react";
import { BsPhone } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import { FaShop } from "react-icons/fa6";
import { PiSquaresFour } from "react-icons/pi";

const Sidebar = ({ setShow, show }) => {
  return (
    <div
      onClick={() => setShow(false)}
      className={`fixed  top-0 left-0 ${show ? "visible" : "invisible"} transition-all duration-100 min-h-screen z-50 w-full bg-black/50`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`min-h-screen ${show ? "translate-x-0" : "-translate-x-full"} transition-all duration-300 relative  bg-white xl:w-[25%] lg:w-[30%] md:w-[35%] w-1/2`}
      >
        <div className="p-10">
          <div className="flex items-center gap-4">
            <div className="w-15 h-15 flex justify-center items-center bg-yellow-500 rounded-full">
              <FaUser />
            </div>
            <div className="">
              <p>Login to Explore</p>
              <h5 className="font-bold">World of flavors</h5>
            </div>
          </div>
          <button className="px-3 uppercase my-5 py-2 rounded-xl border border-black">
            Login
          </button>
          <hr className="border-gray-300" />
          <ul className="flex gap-5 text-gray-700 flex-col my-5">
            <li className="flex cursor-pointer rounded-md transition-all hover:bg-gray-100 p-3 items-center gap-3 text-2xl">
              <PiSquaresFour />
              <h4 className="text-sm font-semibold">Explore Menu</h4>
            </li>
            <li className="flex cursor-pointer rounded-md transition-all hover:bg-gray-100 p-3 items-center gap-3 text-2xl">
              <FaShop />
              <h4 className="text-sm font-semibold">Branch Locator</h4>
            </li>
          </ul>
          <hr className="border-gray-300" />
          <ul className="flex gap-5 text-gray-700 flex-col my-5">
            <li className="flex cursor-pointer rounded-md transition-all hover:bg-gray-100 p-3 items-center gap-3 text-2xl">
              <h4 className="text-sm font-semibold">Blog</h4>
            </li>
            <li className="flex gap-3 cursor-pointer rounded-md transition-all hover:bg-gray-100 p-3 items-center gap-3 text-2xl">
              <h4 className="text-sm font-semibold">Privacy Policy</h4>
            </li>
          </ul>
        </div>
        <div className="p-3 w-full absolute bottom-0 flex justify-center items-center text-center bg-yellow-400">
          <img
            src="https://www.bok.com.pk/sites/default/files/inline-images/Cheezious%20Logo.png"
            className="w-10"
            alt=""
          />
          <h3 className="text-xl">Cheezious Hotline</h3>
          <BsPhone />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
