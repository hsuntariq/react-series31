import React, { useState } from "react";
import { BsCart, BsPerson, BsSend } from "react-icons/bs";
import { FaChevronRight, FaPlane, FaSearch } from "react-icons/fa";
import { FaLocationDot, FaShop } from "react-icons/fa6";
import { MdOutlineFilterList } from "react-icons/md";
import Sidebar from "./Sidebar";
import Modal from "./Modal";

const Navbar = () => {
  const [show, setShow] = useState(false);
  return (
    <>
      <div className="flex justify-between items-center gap-4 p-3">
        <MdOutlineFilterList
          onClick={() => setShow(true)}
          className="text-[30px] cursor-pointer text-orange-500"
        />
        <img
          src="https://cheezious.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FmainLogo.c4a33b22.png&w=1200&q=75"
          className="w-35"
          alt=""
        />
        <div className="   lg:flex hidden  rounded-md">
          <div className="flex p-2 items-center z-3 rounded-md gap-4 bg-yellow-300 uppercase">
            <FaLocationDot />
            <h3 className="font-semibold">Delivery</h3>
          </div>
          <div className="flex p-2 items-center -ms-1 gap-4 bg-gray-100 border border-gray-200 rounded-e-md uppercase text-gray-600">
            <FaShop />
            <h3 className="font-semibold">pickup</h3>
          </div>
        </div>
        <div className="lg:flex hidden   w-full bg-gray-100 items-center p-2 rounded-md gap-3">
          <FaSearch />
          <input
            type="text"
            placeholder="Find in Cheezious"
            className="text-gray-600 outline-0 text-sm w-full"
          />
        </div>
        <div className="lg:flex hidden   p-2 items-center z-3 rounded-md gap-4 bg-gray-100 uppercase">
          <BsSend className="text-gray-500" />
          <input
            type="text"
            placeholder="Enter the delivery"
            className="text-gray-600 outline-0 text-sm w-full"
          />
          <FaChevronRight className="text-gray-500" />
        </div>
        <div className="flex gap-3 items-center">
          <div className="flex   bg-yellow-400 items-center p-2 rounded-md gap-3">
            <BsCart />
            <h3 className="font-semibold uppercase">Cart</h3>
          </div>
          <div className="flex   bg-yellow-400 items-center p-2 rounded-md gap-3">
            <BsPerson />
            <h3 className="font-semibold uppercase">Login</h3>
          </div>
        </div>
      </div>

      <div className="flex w-full p-3 lg:hidden  rounded-md">
        <div className="flex w-full justify-center p-2 items-center z-3 rounded-md gap-4 bg-yellow-300 uppercase">
          <FaLocationDot />
          <h3 className="font-semibold">Delivery</h3>
        </div>
        <div className="flex w-full justify-center p-2 items-center -ms-1 gap-4 bg-gray-100 border border-gray-200 rounded-e-md uppercase text-gray-600">
          <FaShop />
          <h3 className="font-semibold">pickup</h3>
        </div>
      </div>

      <Sidebar setShow={setShow} show={show} />
      <Modal />
    </>
  );
};

export default Navbar;
