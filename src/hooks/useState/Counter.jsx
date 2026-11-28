import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleCount = (e) => {
    if (e.target.innerHTML == "Decrease") {
      setCount(count - 1);
    } else if (e.target.innerHTML == "Reset") {
      setCount(0);
    } else {
      setCount(count + 1);
    }
  };

  return (
    <>
      <div className="text-center">
        <h1
          className={`text-9xl ${count > 0 ? "text-green-500" : count < 0 ? "text-red-500" : "text-yellow-500"} `}
        >
          {count}
        </h1>
        <button
          onClick={handleCount}
          className="px-4 py-2 mx-3 rounded-md bg-red-500 text-white hover:bg-red-700 active:scale-95 transition-all"
        >
          Decrease
        </button>
        <button
          onClick={handleCount}
          className="px-4 py-2 mx-3 rounded-md bg-yellow-500 text-white hover:bg-yellow-700 active:scale-95 transition-all"
        >
          Reset
        </button>
        <button
          onClick={handleCount}
          className="px-4 py-2 mx-3 rounded-md bg-green-500 text-white hover:bg-green-700 active:scale-95 transition-all"
        >
          Increase
        </button>
      </div>
    </>
  );
};

export default Counter;
