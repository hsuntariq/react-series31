import React from "react";
import { BsShop } from "react-icons/bs";
import { FaSearch } from "react-icons/fa";
import Card from "./Card";
import { storeData } from "./Database";

const Modal = () => {
  return (
    <>
      <div className="fixed top-0 flex justify-center items-center left w-full min-h-screen bg-black/50 z-50">
        <div className="w-[90%] bg-white p-5 rounded-md shadow-2xl md:w-[60%] ">
          <div className="flex gap-3">
            <div className="left w-full">
              <div className="flex    w-full bg-gray-100 items-center p-2 rounded-md gap-3">
                <FaSearch />
                <input
                  type="text"
                  placeholder="Search By Branch"
                  className="text-gray-600 outline-0 text-sm w-full"
                />
              </div>
              <h1 className="text-3xl">All Branches</h1>

              {storeData.map((item, index) => {
                return <Card {...item} />;
              })}
            </div>
            <div className="right w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.8819661664184!2d73.0677711752074!3d33.63430233968366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df952bcb803483%3A0xd096f7b2c5d25736!2sCheezious%20Chandni%20Chowk!5e0!3m2!1sen!2s!4v1795173507698!5m2!1sen!2s"
                width="100%"
                height="450"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
