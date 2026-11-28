import React, { useState } from "react";
import toast from "react-hot-toast";
import Values from "values.js";
import SingleColor from "./SingleColor";
const Generator = () => {
  const [color, setColor] = useState("");
  const [error, setError] = useState(false);
  const [list, setList] = useState(new Values("cyan").all(10));
  const handleColor = (e) => {
    e.preventDefault();

    try {
      const myColors = new Values(color).all(10);
      setList(myColors);
      console.log(myColors);
      setError(false);
    } catch (error) {
      toast.error("Invalid Color");
      setError(true);
    }

    setTimeout(() => {
      setError(false);
    }, 3000);
    setColor("");
  };

  return (
    <>
      <form className="p-5 w-1/2 shadow-lg shadow-gray-500 mx-auto my-10 rounded-md">
        <label htmlFor="" className="text-gray-500 font-semibold text-sm">
          Color
        </label>
        <input
          value={color}
          onChange={(e) => setColor(e.target.value)}
          type="text"
          className={`p-2 ${error && "border-red-500"} rounded-md focus:border-green-500 outline-0 border w-full my-2 border-gray-300`}
          placeholder="e.g. Green"
        />
        {error && (
          <p className="text-sm text-red-500 font-semibold">Invalid Color</p>
        )}

        <button
          style={{
            backgroundColor: color && color,
          }}
          onClick={handleColor}
          className={`  w-full p-2 rounded-md my-1  bg-gray-800 text-white`}
        >
          Generate
        </button>
      </form>

      <div className="grid mx-auto w-[90%] container grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((item, index) => {
          return <SingleColor {...item} hex={item.hex} key={index} />;
        })}
      </div>
    </>
  );
};

export default Generator;
