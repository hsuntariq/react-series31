import React, { useEffect, useState } from "react";

const CleanUp = () => {
  const [size, setSize] = useState(window.innerWidth);

  const handleSize = () => {
    setSize(window.innerWidth);
  };

  useEffect(() => {
    window.addEventListener("resize", handleSize);
    console.log("use effect ran");

    return () => {
      window.removeEventListener("resize", handleSize);
      console.log("clean up ran");
    };
  });

  return (
    <>
      <div className="text-center">
        <h1 className="text-5xl">Window Size: {size} px</h1>
      </div>
    </>
  );
};

export default CleanUp;
