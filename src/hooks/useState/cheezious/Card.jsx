import React from "react";
import { BsShop } from "react-icons/bs";

const Card = ({
  address,
  name,
  timing,
  status,
  distance,
  icon,
  locationIcon,
  clockIcon,
  arrowIcon,
}) => {
  return (
    <>
      <div className="w-full max-w-2xl bg-[#fffdf0] border border-gray-100 flex items-center justify-between px-3 py-4">
        <div className="flex items-center gap-4">
          {/* Store Icon */}
          <div className="w-14 h-14 rounded-full bg-yellow-400 flex items-center justify-center shrink-0">
            {icon}
          </div>

          {/* Store Details */}
          <div className="flex flex-col">
            <h2 className="text-[16px] font-bold text-[#222222] leading-tight">
              {name}
            </h2>

            <p className="text-gray-500 text-sm text-base mt-1">{address}</p>

            <p className="text-[12px] font-bold text-[#222222] mt-0.5">
              {timing}
            </p>

            <div className="flex items-center gap-2 mt-0.5">
              <span
                className={`${status == "Closed" ? "text-red-500" : "text-green-700"} font-bold text-sm`}
              >
                {status}
              </span>
              <span className="text-gray-400 text-sm">{distance}</span>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div className="text-orange-500 shrink-0 ml-3">
          <i className="fa-solid fa-chevron-right text-xl"></i>
        </div>
      </div>
    </>
  );
};

export default Card;
