import React, { useEffect, useState } from "react";

const EffectBasics = () => {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);

  useEffect(() => {
    document.title = `(${count},${count2}) new messages`;
  }, [count2]);

  return (
    <>
      <div className="text-center">
        <h1 className="text-5xl text-center my-5">{count}</h1>
        <button
          onClick={() => setCount(count + 1)}
          className="px-3 py-2 rounded-md bg-green-500"
        >
          Add
        </button>
      </div>
      <div className="text-center">
        <h1 className="text-5xl text-center my-5">{count2}</h1>
        <button
          onClick={() => setCount2(count2 + 1)}
          className="px-3 py-2 rounded-md bg-green-500"
        >
          Add2
        </button>
      </div>
    </>
  );
};

export default EffectBasics;
