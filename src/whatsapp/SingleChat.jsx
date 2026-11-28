import React from "react";

const SingleChat = ({ image, name, messagecount, time, message }) => {
  return (
    <>
      <div className="flex items-center shadow-2xl my-3 p-3 rounded-md justify-between">
        <div className="flex items-center gap-3">
          <img
            src={image}
            className="w-15 h-15 rounded-full border border-green-500"
            alt=""
          />
          <div className="">
            <h2>Username</h2>
            <p className="text-gray-500">{message}</p>
          </div>
        </div>

        <div className="">
          <p className="text-gray-500 text-sm">{time}</p>
          <div className="h-5 w-5 text-white font-bold text-sm text-center bg-green-500 rounded-full ms-auto">
            {messagecount}
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleChat;
