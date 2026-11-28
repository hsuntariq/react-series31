import React, { useState } from "react";
import toast from "react-hot-toast";
import { IoCopyOutline } from "react-icons/io5";
import { IoCheckmarkDone } from "react-icons/io5";

const SingleColor = ({ rgb, hex, type }) => {
  const [copy, setCopy] = useState(false);
  const handleCopy = () => {
    setCopy(true);
    navigator.clipboard.writeText(`#${hex}`);
    toast.success("Copied Successfully");
    setTimeout(() => {
      setCopy(false);
    }, 2000);
  };

  return (
    <div
      style={{
        backgroundColor: `rgb(${rgb})`,
      }}
      className={` ${type == "shade" ? "text-white" : "text-black"} p-20 group rounded-md shadow-2xl relative  overflow-hidden`}
    >
      {copy ? (
        <IoCheckmarkDone className="absolute cursor-pointer group-hover:translate-y-0 transition-all duration-300 top-5 left-5 text-2xl -translate-y-20" />
      ) : (
        <IoCopyOutline
          onClick={handleCopy}
          className="absolute cursor-pointer group-hover:translate-y-0 transition-all duration-300 top-5 left-5 text-2xl -translate-y-20"
        />
      )}

      <h2 className="text-xl text-center">#{hex}</h2>
    </div>
  );
};

export default SingleColor;
