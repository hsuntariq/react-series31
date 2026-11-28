import React, { useState } from "react";

const StateBasics = () => {
  const [title, setTitle] = useState("Salam");

  const handleClick = () => {
    if (title == "Salam") {
      setTitle("Wa laikum Salam");
    } else {
      setTitle("Salam");
    }
  };

  return (
    <>
      <div className="text-center">
        <h1 className="text-5xl">{title}</h1>
        <button
          onClick={handleClick}
          className="px-5 my-10 cursor-pointer active:scale-95 py-2 rounded-md text-white bg-black hover:bg-black/70"
        >
          Change title
        </button>
      </div>
    </>
  );
};

export default StateBasics;
